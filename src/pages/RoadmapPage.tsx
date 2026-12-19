import { useMemo, useState } from 'react'
import { BookOpen, Calendar, CheckCircle2, ChevronRight, Clock, Flag, GraduationCap, Sparkles, Trophy } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

export function RoadmapPage() {
  const { roadmap, setRoadmap } = useApp()
  const [activePhase, setActivePhase] = useState(roadmap.find((p) => p.status === 'in-progress')?.id || roadmap[0].id)

  const totals = useMemo(() => {
    const all = roadmap.flatMap((p) => p.tasks)
    const done = all.filter((t) => t.done).length
    return { done, total: all.length, pct: Math.round((done / all.length) * 100) }
  }, [roadmap])

  const toggleTask = (phaseId: string, taskId: string) => {
    setRoadmap((prev) =>
      prev.map((p) =>
        p.id !== phaseId
          ? p
          : { ...p, tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)) },
      ),
    )
  }

  const markPhaseDone = (phaseId: string) => {
    setRoadmap((prev) =>
      prev.map((p) => (p.id === phaseId ? { ...p, status: 'completed', tasks: p.tasks.map((t) => ({ ...t, done: true })) } : p)),
    )
  }

  const active = roadmap.find((p) => p.id === activePhase) || roadmap[0]
  const activeDone = active.tasks.filter((t) => t.done).length
  const activePct = Math.round((activeDone / active.tasks.length) * 100)

  const statusBadge = (status: string) => {
    if (status === 'completed') return <Badge variant="success">Completed</Badge>
    if (status === 'in-progress') return <Badge variant="default">In progress</Badge>
    return <Badge variant="muted">Upcoming</Badge>
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Overview */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="overflow-hidden">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-primary">Your personalized plan</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">Roadmap to Software Developer</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  A step-by-step plan built around your goals and skill gaps. Stay consistent and you’ll be interview-ready in 12 weeks.
                </p>
              </div>
              <div className="shrink-0 rounded-2xl bg-primary/5 px-5 py-4 text-center">
                <p className="text-3xl font-bold text-primary">{totals.pct}%</p>
                <p className="mt-1 text-xs font-medium text-muted-foreground">Overall progress</p>
              </div>
            </div>
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{totals.done} of {totals.total} tasks completed</span>
                <span className="font-medium text-foreground">{totals.pct}%</span>
              </div>
              <Progress value={totals.pct} className="h-2.5" />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"><Calendar className="h-4 w-4" /></div>
                <div><p className="text-xs text-muted-foreground">Timeline</p><p className="text-sm font-semibold text-foreground">12 weeks</p></div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300"><Flag className="h-4 w-4" /></div>
                <div><p className="text-xs text-muted-foreground">Target role</p><p className="text-sm font-semibold text-foreground">SDE</p></div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"><Trophy className="h-4 w-4" /></div>
                <div><p className="text-xs text-muted-foreground">Current streak</p><p className="text-sm font-semibold text-foreground">4 days</p></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-500/10 dark:to-violet-500/10 border-indigo-100 dark:border-indigo-500/10">
          <CardContent className="p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Sparkles className="h-5 w-5" /></div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">Focus for this week</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Master DSA patterns — arrays, hashing, and trees. Consistency beats intensity.</p>
            <div className="mt-5 space-y-2">
              {['Solve 5 array problems', 'Revise tree traversals', 'Take 1 mock test'].map((t) => (
                <div key={t} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary/60" /> {t}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        {/* Phases list */}
        <Card>
          <CardHeader>
            <CardTitle>Phases</CardTitle>
            <CardDescription>Your journey, step by step</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {roadmap.map((phase, idx) => {
              const done = phase.tasks.filter((t) => t.done).length
              const pct = Math.round((done / phase.tasks.length) * 100)
              const active = phase.id === activePhase
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhase(phase.id)}
                  className={cn(
                    'w-full rounded-2xl border p-4 text-left transition-all',
                    active ? 'border-primary/30 bg-primary/5 ring-1 ring-primary/20' : 'border-transparent hover:bg-muted/60',
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn('mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold',
                      phase.status === 'completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : phase.status === 'in-progress' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400')}>
                      {phase.status === 'completed' ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className={cn('text-sm font-semibold truncate', active ? 'text-foreground' : 'text-foreground/90')}>{phase.title}</p>
                        <ChevronRight className={cn('h-4 w-4 shrink-0 text-muted-foreground transition', active && 'text-primary')} />
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{phase.duration}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Progress value={pct} className="h-1.5 flex-1" />
                        <span className="text-[11px] text-muted-foreground">{pct}%</span>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </CardContent>
        </Card>

        {/* Phase detail */}
        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between space-y-0">
            <div>
              <div className="flex items-center gap-2 mb-2">{statusBadge(active.status)}</div>
              <CardTitle className="text-xl">{active.title}</CardTitle>
              <CardDescription className="mt-1.5">{active.description}</CardDescription>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{active.duration}</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5" />{activeDone}/{active.tasks.length} tasks done</span>
              </div>
            </div>
            {active.status !== 'completed' && (
              <Button variant="outline" size="sm" onClick={() => markPhaseDone(active.id)}>Mark phase complete</Button>
            )}
          </CardHeader>
          <CardContent>
            <div className="mb-5">
              <div className="mb-2 flex justify-between text-sm"><span className="text-muted-foreground">Phase progress</span><span className="font-semibold">{activePct}%</span></div>
              <Progress value={activePct} className="h-2" />
            </div>
            <div className="space-y-3">
              {active.tasks.map((task) => (
                <label key={task.id} className={cn('flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition', task.done ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-500/20 dark:bg-emerald-500/5' : 'border-border hover:bg-muted/40')}>
                  <input type="checkbox" checked={task.done} onChange={() => toggleTask(active.id, task.id)} className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" />
                  <div className="flex-1 min-w-0">
                    <p className={cn('text-sm font-semibold', task.done ? 'text-muted-foreground line-through' : 'text-foreground')}>{task.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{task.kind}</p>
                  </div>
                  <span className={cn('rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide',
                    task.kind === 'Project' ? 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                    : task.kind === 'Course' ? 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300'
                    : task.kind === 'Practice' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300')}>
                    {task.kind}
                  </span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
