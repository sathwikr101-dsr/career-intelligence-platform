import { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarDays,
  Clock,
  Crown,
  FileText,
  Globe2,
  GraduationCap,
  MessageSquare,
  MoreHorizontal,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useApp } from '@/lib/app-context'
import { recommendedJobs } from '@/lib/data'
import { cn } from '@/lib/utils'

const readiness = 87

const skillGaps = [
  { label: 'Data Structures & Algorithms', value: 82, status: 'strong' },
  { label: 'SQL & Databases', value: 74, status: 'strong' },
  { label: 'Projects & Portfolio', value: 68, status: 'moderate' },
  { label: 'System Design', value: 45, status: 'focus' },
] as const

const statusDot: Record<string, string> = {
  strong: 'bg-emerald-400',
  moderate: 'bg-amber-400',
  focus: 'bg-primary',
}

const timeline = [
  { label: 'Learner', icon: GraduationCap, active: false },
  { label: 'Intern', icon: Users, active: false },
  { label: 'SDE-1', icon: Briefcase, active: true },
  { label: 'Senior SDE', icon: Crown, active: false },
]

export function DashboardPage() {
  const navigate = useNavigate()
  const { user, tasks, setTasks, applications } = useApp()

  const completedTasks = tasks.filter((t) => t.done).length
  const topJobs = recommendedJobs.slice(0, 3)

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
    <div className="space-y-4 animate-fade-up">
      {/* Row 1: Career goal, match score, skill gap */}
      <div className="grid gap-4 xl:grid-cols-12">
        {/* Career Goal — cream highlight card */}
        <Card className="relative overflow-hidden border-[#f3ead8] bg-[#f3ead8] text-[#132033] shadow-[0_18px_50px_rgba(0,0,0,0.35)] xl:col-span-4">
          <CardContent className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Target className="h-[18px] w-[18px]" />
                </span>
                <p className="text-sm font-semibold text-[#1c2635]">Career Goal</p>
              </div>
              <MoreHorizontal className="h-4 w-4 text-[#6b6253]" />
            </div>
            <h2 className="mt-7 font-display text-[28px] font-semibold leading-[1.15] text-[#101827] sm:text-[32px]">
              {user.targetRole}
            </h2>
            <p className="mt-3 max-w-[28ch] text-xs leading-relaxed text-[#5b5548]">
              Your north-star role, shaped by your skills, interests, and career goals.
            </p>
            <div className="mt-auto pt-6">
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#d8cdb8] bg-white/40 px-3 py-1.5 text-xs font-semibold text-[#1c2635]">
                <Target className="h-3.5 w-3.5" /> Target Role
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Career Match Score */}
        <Card className="card-glow relative overflow-hidden border-border/80 bg-card/80 xl:col-span-3">
          <CardContent className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">Career Match Score</p>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="relative mx-auto my-4 flex h-44 w-44 items-center justify-center">
              <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
                <defs>
                  <linearGradient id="score-ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ff9b7a" />
                    <stop offset="100%" stopColor="#f2b56b" />
                  </linearGradient>
                </defs>
                <circle cx="70" cy="70" r="56" fill="none" stroke="hsl(var(--border))" strokeWidth="9" />
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  fill="none"
                  stroke="url(#score-ring)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 56}
                  strokeDashoffset={2 * Math.PI * 56 * (1 - readiness / 100)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-5xl font-semibold tracking-tight text-foreground">{readiness}%</span>
                <span className="mt-1 text-xs font-semibold text-primary">Strong Match</span>
              </div>
            </div>
            <div className="mt-auto flex items-center justify-center gap-2 rounded-xl border border-border/70 bg-white/[0.03] px-3 py-2 text-[11px] text-muted-foreground">
              <TrendingUp className="h-3.5 w-3.5 text-primary" /> Top 15% of professionals
            </div>
          </CardContent>
        </Card>

        {/* Skill Gap Map */}
        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-5">
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">Skill Gap Map</p>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-6 space-y-5">
              {skillGaps.map((s) => (
                <div key={s.label}>
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <span className="text-sm text-foreground/90">{s.label}</span>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-sm font-semibold text-foreground">{s.value}%</span>
                      <span className={cn('h-2 w-2 rounded-full', statusDot[s.status])} />
                    </div>
                  </div>
                  <Progress
                    value={s.value}
                    className="h-2 bg-white/[0.06]"
                    indicatorClassName="bg-gradient-to-r from-[#ff9b7a] to-[#f47c5c]"
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400" />Strong</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400" />Moderate</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" />Needs Focus</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Timeline, Job Match, Interview Prep */}
      <div className="grid gap-4 xl:grid-cols-12">
        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-6">
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <CalendarDays className="h-[18px] w-[18px]" />
                </span>
                <p className="text-sm font-semibold text-foreground">Career Path Timeline</p>
              </div>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-7 flex items-center justify-between gap-1 overflow-x-auto pb-1 scrollbar-none">
              {timeline.map((step, idx) => {
                const Icon = step.icon
                return (
                  <Fragment key={step.label}>
                    <button onClick={() => navigate('/app/roadmap')} className="group flex min-w-[66px] flex-col items-center gap-2.5">
                      <span
                        className={cn(
                          'flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200',
                          step.active
                            ? 'border-primary bg-primary/10 text-primary shadow-[0_0_0_5px_rgba(244,124,92,0.08),0_0_26px_rgba(244,124,92,0.25)]'
                            : 'border-border bg-white/[0.03] text-muted-foreground group-hover:border-primary/40 group-hover:text-foreground',
                        )}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className={cn('text-xs font-medium', step.active ? 'text-primary' : 'text-muted-foreground')}>{step.label}</span>
                    </button>
                    {idx < timeline.length - 1 && (
                      <div className="flex flex-1 items-center gap-1 pb-5 text-muted-foreground/60">
                        <span className="h-px flex-1 bg-gradient-to-r from-border to-primary/50" />
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </Fragment>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-3">
          <CardContent className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Briefcase className="h-[18px] w-[18px]" />
                </span>
                <p className="text-sm font-semibold text-foreground">Job Match</p>
              </div>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <h3 className="mt-5 font-display text-[26px] font-semibold leading-tight text-primary">High-fit role</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Roles matched to your profile. {applications.length} applications tracked.
            </p>
            <Button
              variant="outline"
              className="mt-auto w-full justify-between border-border/80 bg-white/[0.03] text-xs hover:border-primary/30"
              onClick={() => navigate('/app/jobs')}
            >
              View Opportunities <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-3">
          <CardContent className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <MessageSquare className="h-[18px] w-[18px]" />
                </span>
                <p className="text-sm font-semibold text-foreground">Interview Prep</p>
              </div>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <h3 className="mt-5 font-display text-[26px] font-semibold leading-tight text-primary">
              3 practice rounds completed
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Keep building confidence with focused mock rounds.
            </p>
            <Button
              variant="outline"
              className="mt-auto w-full justify-between border-border/80 bg-white/[0.03] text-xs hover:border-primary/30"
              onClick={() => navigate('/app/chatbot')}
            >
              Continue Prep <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Resume, Learning Path, Regional Adaptation */}
      <div className="grid gap-4 xl:grid-cols-12">
        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-3">
          <CardContent className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <FileText className="h-[18px] w-[18px]" />
                </span>
                <p className="text-sm font-semibold text-foreground">Resume Optimization</p>
              </div>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <h3 className="mt-5 font-display text-[24px] font-semibold leading-tight text-primary">
              ATS alignment improved
            </h3>
            <Button
              variant="outline"
              className="mt-auto w-full justify-between border-border/80 bg-white/[0.03] text-xs hover:border-primary/30"
              onClick={() => navigate('/app/resume')}
            >
              View My Resume <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-3">
          <CardContent className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <BookOpen className="h-[18px] w-[18px]" />
                </span>
                <p className="text-sm font-semibold text-foreground">Learning Path</p>
              </div>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <h3 className="mt-5 font-display text-[24px] font-semibold leading-tight text-primary">
              4 modules recommended
            </h3>
            <Button
              variant="outline"
              className="mt-auto w-full justify-between border-border/80 bg-white/[0.03] text-xs hover:border-primary/30"
              onClick={() => navigate('/app/roadmap')}
            >
              Start Learning <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-6">
          <CardContent className="flex h-full flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex min-w-[190px] flex-col sm:max-w-[190px]">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Globe2 className="h-[18px] w-[18px]" />
                </span>
                <p className="text-sm font-semibold text-foreground">Regional Adaptation Layer</p>
              </div>
              <h3 className="mt-5 font-display text-[24px] font-semibold leading-tight text-primary">
                Localized market fit
              </h3>
              <Button
                variant="outline"
                className="mt-4 w-full justify-between border-border/80 bg-white/[0.03] text-xs hover:border-primary/30"
                onClick={() => navigate('/app/jobs')}
              >
                View Regional Insights <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
            <WorldMap />
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Today's plan + top matches (keeps dashboard interactive) */}
      <div className="grid gap-4 xl:grid-cols-12">
        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-5">
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Clock className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Today&apos;s Plan</p>
                  <p className="text-[11px] text-muted-foreground">Stay consistent, one task at a time</p>
                </div>
              </div>
              <Badge variant="secondary">{completedTasks}/{tasks.length}</Badge>
            </div>
            <div className="mt-4 space-y-2">
              {tasks.map((t) => (
                <label key={t.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-border/70 hover:bg-white/[0.03]">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggleTask(t.id)}
                    className="mt-0.5 h-4 w-4 rounded border-border bg-transparent accent-[#f47c5c]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className={cn('text-sm font-medium', t.done ? 'text-muted-foreground line-through' : 'text-foreground')}>{t.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{t.due}</span>
                      <span>·</span>
                      <span>{t.type}</span>
                    </div>
                  </div>
                  {t.priority === 'high' && !t.done && <span className="mt-1.5 h-2 w-2 rounded-full bg-primary" />}
                </label>
              ))}
            </div>
            <Button variant="outline" className="mt-4 w-full border-border/80 bg-white/[0.03]" onClick={() => navigate('/app/roadmap')}>
              View full roadmap
            </Button>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/80 bg-card/80 xl:col-span-7">
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Briefcase className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Top Job Matches</p>
                  <p className="text-[11px] text-muted-foreground">Roles picked for you based on your profile</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate('/app/jobs')}>
                See all <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="mt-4 space-y-3">
              {topJobs.map((job) => (
                <div key={job.id} className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-white/[0.02] p-3.5 transition hover:border-primary/25 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-sm font-bold text-primary">
                      {job.logo}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">{job.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{job.company} · {job.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="text-right">
                      <p className="text-base font-bold text-primary">{job.match}%</p>
                      <p className="text-[10px] text-muted-foreground">match</p>
                    </div>
                    <Button size="sm" variant="outline" className="border-border/80 bg-white/[0.03]" onClick={() => navigate('/app/jobs')}>View</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function WorldMap() {
  const pins = [
    { x: 78, y: 62 },
    { x: 198, y: 52 },
    { x: 322, y: 68 },
    { x: 214, y: 112 },
    { x: 350, y: 134 },
    { x: 100, y: 130 },
  ]

  return (
    <div className="relative h-40 min-w-0 flex-1 overflow-hidden rounded-2xl border border-border/60 bg-[#0b1322]/70">
      <svg viewBox="0 0 420 180" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <pattern id="map-dots" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="1.6" cy="1.6" r="1.05" fill="#6b7c95" />
          </pattern>
          <radialGradient id="map-glow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#f47c5c" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f47c5c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="420" height="180" fill="url(#map-glow)" />
        <g fill="url(#map-dots)" opacity="0.72">
          {/* North America */}
          <path d="M42 44 Q66 26 104 34 Q126 42 122 62 Q112 84 96 96 Q78 100 62 86 Q46 70 42 44 Z" />
          {/* South America */}
          <path d="M96 106 Q114 102 122 118 Q124 144 108 166 Q92 156 86 132 Q84 116 96 106 Z" />
          {/* Europe */}
          <path d="M172 42 Q198 32 224 42 Q230 58 216 70 Q196 78 180 66 Q170 56 172 42 Z" />
          {/* Africa */}
          <path d="M182 82 Q210 74 234 86 Q244 110 232 136 Q216 156 202 146 Q188 128 182 108 Z" />
          {/* Asia */}
          <path d="M232 38 Q282 28 340 44 Q372 58 358 84 Q326 100 286 96 Q252 88 236 68 Z" />
          {/* Australia */}
          <path d="M326 120 Q354 112 378 128 Q376 148 350 158 Q326 150 326 120 Z" />
        </g>
        {pins.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="9" fill="#f47c5c" opacity="0.14" />
            <circle cx={p.x} cy={p.y} r="4.2" fill="#f47c5c" stroke="#0b1322" strokeWidth="1.5" />
            <circle cx={p.x} cy={p.y} r="1.5" fill="#fff3ea" />
          </g>
        ))}
      </svg>
    </div>
  )
}
