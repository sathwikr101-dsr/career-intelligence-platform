from collections import Counter
from pathlib import Path

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
import pandas as pd
import pymupdf

app = FastAPI(title="Career Intelligence Platform API")

CSV_PATH = Path(__file__).resolve().parent.parent / "data" / "job_postings.csv"

ROLE_SKILLS: dict[str, list[str]] = {
    "Data Analyst": ["python", "sql", "pandas", "excel", "power bi", "statistics"],
    "Full Stack Developer": ["javascript", "react", "node.js", "sql", "git", "html", "css"],
    "AI / ML Engineer": ["python", "machine learning", "scikit-learn", "pandas", "sql", "git"],
    "Backend / Software Engineer": ["python", "java", "sql", "api", "git", "docker"],
}

FALLBACK_POSTINGS = [
    {"role": role, "skills": ", ".join(skills), "postings_count": 1000}
    for role, skills in ROLE_SKILLS.items()
]

RESUME_SECTIONS: list[str] = ["education", "project", "projects", "experience", "internship", "skills"]


def extract_pdf_text(pdf_bytes: bytes) -> str:
    try:
        with pymupdf.open(stream=pdf_bytes, filetype="pdf") as doc:
            return " ".join(page.get_text("text") for page in doc).lower()
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not read PDF file: {exc}") from exc


def load_job_postings_df() -> pd.DataFrame:
    if CSV_PATH.exists():
        df = pd.read_csv(CSV_PATH)
    else:
        df = pd.DataFrame(FALLBACK_POSTINGS)

    df.columns = [col.strip().lower().replace(" ", "_") for col in df.columns]
    required_cols = {"role", "skills", "postings_count"}
    if not required_cols.issubset(df.columns):
        raise HTTPException(
            status_code=500,
            detail=f"CSV must contain columns: {sorted(required_cols)}",
        )

    df = df.dropna(subset=["role", "skills"]).copy()
    df["role"] = df["role"].astype(str).str.strip()
    df["postings_count"] = pd.to_numeric(df["postings_count"], errors="coerce").fillna(1).astype(int)
    df["skill_list"] = df["skills"].astype(str).apply(
        lambda raw: sorted({s.strip().lower() for s in raw.split(",") if s.strip()})
    )
    return df


def build_role_benchmarks(df: pd.DataFrame) -> dict[str, list[str]]:
    benchmarks: dict[str, list[str]] = {}
    for role, group in df.groupby("role"):
        combined: list[str] = []
        for skills in group["skill_list"]:
            combined.extend(skills)
        if combined:
            benchmarks[role] = sorted(set(combined))
    return benchmarks or ROLE_SKILLS


def score_roles(resume_text: str, role_benchmarks: dict[str, list[str]] | None = None) -> list[dict]:
    benchmarks = role_benchmarks or ROLE_SKILLS
    results = []
    for role, required_skills in benchmarks.items():
        matched = [skill for skill in required_skills if skill in resume_text]
        missing = [skill for skill in required_skills if skill not in resume_text]
        match_pct = round((len(matched) / len(required_skills)) * 100, 1) if required_skills else 0.0
        results.append(
            {
                "role": role,
                "match_percentage": match_pct,
                "matched_skills": matched,
                "missing_skills": missing,
            }
        )
    results.sort(key=lambda item: item["match_percentage"], reverse=True)
    return results


@app.get("/")
def health_check():
    return {"status": "Career Intelligence API is running"}


@app.get("/api/market-trends")
def get_market_trends(role: str | None = None):
    df = load_job_postings_df()

    if role:
        df = df[df["role"].str.lower() == role.strip().lower()]
        if df.empty:
            raise HTTPException(status_code=404, detail=f"No postings found for role '{role}'")

    role_summary = (
        df.groupby("role", as_index=False)["postings_count"]
        .sum()
        .sort_values("postings_count", ascending=False)
    )

    skill_demand: Counter[str] = Counter()
    for _, row in df.iterrows():
        for skill in row["skill_list"]:
            skill_demand[skill] += int(row["postings_count"])

    total_postings = int(role_summary["postings_count"].sum())

    return {
        "source": str(CSV_PATH) if CSV_PATH.exists() else "fallback_defaults",
        "total_postings": total_postings,
        "role_demand": role_summary.to_dict(orient="records"),
        "top_skills": [
            {
                "skill": skill,
                "weighted_demand": count,
                "share_percentage": round((count / total_postings) * 100, 1) if total_postings else 0.0,
            }
            for skill, count in skill_demand.most_common(15)
        ],
    }


@app.post("/api/evaluate-profile")
async def evaluate_profile(
    file: UploadFile = File(...),
    target_role: str = Form("AI / ML Engineer"),
    aptitude_score: float = Form(70.0),
    projects_count: int = Form(2),
    certifications_count: int = Form(1),
):
    pdf_bytes = await file.read()
    resume_text = extract_pdf_text(pdf_bytes)

    df = load_job_postings_df()
    benchmarks = build_role_benchmarks(df)
    ranked_roles = score_roles(resume_text, benchmarks)

    selected_role_data = next(
        (r for r in ranked_roles if r["role"].lower() == target_role.lower()),
        ranked_roles[0],
    )

    skill_component = selected_role_data["match_percentage"]
    projects_component = round(min(max(projects_count, 0) / 3, 1.0) * 100, 1)
    aptitude_component = round(min(max(aptitude_score, 0.0), 100.0), 1)
    certifications_component = round(min(max(certifications_count, 0) / 2, 1.0) * 100, 1)
    found_sections = [sec for sec in RESUME_SECTIONS if sec in resume_text]
    resume_quality_component = round(min(len(found_sections) / 4, 1.0) * 100, 1)

    readiness_score = round(
        0.40 * skill_component
        + 0.25 * projects_component
        + 0.15 * aptitude_component
        + 0.10 * certifications_component
        + 0.10 * resume_quality_component,
        1,
    )

    return {
        "career_readiness_score": readiness_score,
        "target_role": selected_role_data["role"],
        "skill_gap": {
            "match_percentage": selected_role_data["match_percentage"],
            "matched_skills": selected_role_data["matched_skills"],
            "missing_skills": selected_role_data["missing_skills"],
        },
        "score_breakdown": {
            "skills_40_pct": skill_component,
            "projects_25_pct": projects_component,
            "aptitude_15_pct": aptitude_component,
            "certifications_10_pct": certifications_component,
            "resume_quality_10_pct": resume_quality_component,
        },
        "recommended_roles": ranked_roles,
    }