import json
import os
from typing import Literal

from google import genai
from google.genai import types
from pydantic import BaseModel, Field

DEFAULT_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")


class RoadmapPhase(BaseModel):
    week: str = Field(..., description="e.g. Weeks 1-2")
    focus: str
    tasks: list[str]
    deliverable: str


class RoadmapResponse(BaseModel):
    target_role: str
    duration_weeks: int
    overview: str
    phases: list[RoadmapPhase]
    source: Literal["gemini", "fallback"] = "gemini"
    fallback_reason: str | None = None


class InterviewQuestion(BaseModel):
    category: Literal["technical", "system_design", "behavioral"]
    skill_focus: str
    question: str
    what_interviewers_look_for: str


class InterviewQuestionsResponse(BaseModel):
    target_role: str
    experience_level: str
    questions: list[InterviewQuestion]
    source: Literal["gemini", "fallback"] = "gemini"
    fallback_reason: str | None = None


def _build_fallback_roadmap(
    target_role: str,
    missing_skills: list[str],
    current_skills: list[str],
    duration_weeks: int,
    reason: str,
) -> dict:
    weeks = max(1, min(duration_weeks, 24))
    skills = missing_skills or ["Core Fundamentals", "System Design", "Portfolio Project"]
    chunk_size = max(1, (len(skills) + 2) // 3)
    chunks = [skills[i : i + chunk_size] for i in range(0, len(skills), chunk_size)][:3]
    while len(chunks) < 3:
        chunks.append(["Mock Interviews & Resume Polish"])

    w1_end = max(1, round(weeks * 0.4))
    w2_end = max(w1_end + 1, round(weeks * 0.8)) if weeks >= 3 else weeks

    phases = [
        RoadmapPhase(
            week=f"Week 1" if w1_end == 1 else f"Weeks 1-{w1_end}",
            focus=f"Foundations for {target_role}",
            tasks=[
                f"Review existing strengths: {', '.join(current_skills) if current_skills else 'core CS basics'}.",
                f"Study core concepts for: {', '.join(chunks[0])}.",
                "Complete 2 hands-on practice exercises per skill.",
            ],
            deliverable=f"Notes + small scripts covering {chunks[0][0]}.",
        ),
        RoadmapPhase(
            week=f"Week {w1_end + 1}" if w2_end == w1_end + 1 else f"Weeks {w1_end + 1}-{w2_end}",
            focus="Applied Project & Skill Gap Closing",
            tasks=[
                f"Build a mini-feature using: {', '.join(chunks[1])}.",
                "Add unit tests, error handling, and clean README docs.",
            ],
            deliverable=f"Working {target_role} feature module pushed to GitHub.",
        ),
        RoadmapPhase(
            week=f"Weeks {max(w2_end, 1)}-{weeks}",
            focus="Placement Readiness & Mock Interviews",
            tasks=[
                f"Wrap up remaining gaps: {', '.join(chunks[2])}.",
                "Practice 15 role-specific coding and behavioral questions.",
            ],
            deliverable="Demo-ready portfolio project + updated resume bullets.",
        ),
    ]

    return RoadmapResponse(
        target_role=target_role,
        duration_weeks=weeks,
        overview=f"Offline fallback roadmap generated for {target_role} covering {', '.join(skills)}.",
        phases=phases,
        source="fallback",
        fallback_reason=reason,
    ).model_dump()


def _build_fallback_interview_questions(
    target_role: str,
    missing_skills: list[str],
    experience_level: str,
    count: int,
    reason: str,
) -> dict:
    skills = missing_skills or ["REST APIs", "SQL", "Problem Solving"]
    templates: list[InterviewQuestion] = []

    for i in range(max(1, min(count, 10))):
        skill = skills[i % len(skills)]
        if i % 3 == 0:
            templates.append(
                InterviewQuestion(
                    category="technical",
                    skill_focus=skill,
                    question=f"How would you apply {skill} in a {experience_level} {target_role} project, and what edge cases would you test?",
                    what_interviewers_look_for="Concrete trade-offs, failure handling, and clear examples.",
                )
            )
        elif i % 3 == 1:
            templates.append(
                InterviewQuestion(
                    category="system_design",
                    skill_focus=skill,
                    question=f"If traffic spikes 10x on a service relying on {skill}, what bottlenecks appear first and how do you mitigate them?",
                    what_interviewers_look_for="Caching, timeouts, fallbacks, and observability.",
                )
            )
        else:
            templates.append(
                InterviewQuestion(
                    category="behavioral",
                    skill_focus=skill,
                    question=f"Tell me about a time you had to learn {skill} quickly for a team deadline.",
                    what_interviewers_look_for="Ownership, structured debugging, and teammate communication.",
                )
            )

    return InterviewQuestionsResponse(
        target_role=target_role,
        experience_level=experience_level,
        questions=templates,
        source="fallback",
        fallback_reason=reason,
    ).model_dump()


def generate_learning_roadmap(
    target_role: str,
    missing_skills: list[str],
    current_skills: list[str] | None = None,
    duration_weeks: int = 6,
) -> dict:
    current = current_skills or []
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _build_fallback_roadmap(
            target_role, missing_skills, current, duration_weeks, "GEMINI_API_KEY not set"
        )

    prompt = (
        f"Create a practical, week-grouped learning roadmap for a student targeting: {target_role}.\n"
        f"Duration: {duration_weeks} weeks.\n"
        f"Current skills: {', '.join(current) or 'None provided'}.\n"
        f"Missing / priority skills: {', '.join(missing_skills) or 'General role readiness'}.\n"
        "Include concrete tasks, hands-on deliverables, and realistic pacing."
    )

    try:
        client = genai.Client(api_key=api_key)
        response = client.models.generate_content(
            model=DEFAULT_MODEL,
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=RoadmapResponse,
                temperature=0.4,
            ),
        )
        data = response.parsed.model_dump() if response.parsed is not None else json.loads(response.text)
        data["source"] = "gemini"
        data["fallback_reason"] = None
        return data
    except Exception as exc:
        return _build_fallback_roadmap(
            target_role, missing_skills, current, duration_weeks, f"Gemini call failed: {exc}"
        )


def generate_interview_questions(
    target_role: str,
    missing_skills: list[str],
    experience_level: str = "Fresher / Intern",
    count: int = 5,
) -> dict:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _build_fallback_interview_questions(
            target_role, missing_skills, experience_level, count, "GEMINI_API_KEY not set"
        )

    prompt = (
        f"Generate {count} mock interview questions for a {experience_level} candidate targeting {target_role}.\n"
        f"Focus especially on these skill gaps: {', '.join(missing_skills) or 'Core fundamentals'}.\n"
        "Mix technical, system_design, and behavioral questions with what interviewers look for."
    )

    try:
        client = genai.Client(api_key=api_key)
        response = client.models.generate_content(
            model=DEFAULT_MODEL,
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=InterviewQuestionsResponse,
                temperature=0.5,
            ),
        )
        data = response.parsed.model_dump() if response.parsed is not None else json.loads(response.text)
        data["source"] = "gemini"
        data["fallback_reason"] = None
        return data
    except Exception as exc:
        return _build_fallback_interview_questions(
            target_role, missing_skills, experience_level, count, f"Gemini call failed: {exc}"
        )