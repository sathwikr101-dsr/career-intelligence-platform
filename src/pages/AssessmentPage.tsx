import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { assessmentQuestions, skillRadar } from '@/lib/data'
import { cn } from '@/lib/utils'
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip } from 'recharts'

export function AssessmentPage() {
  const [started, setStarted] = useState(false)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [finished, setFinished] = useState(false)

  const total = assessmentQuestions.length
  const current = assessmentQuestions[index]
  const progress = ((Object.keys(answers).length) / total) * 100

  const result = useMemo(() => {
    const score = Object.values(answers).reduce((a, b) => a + b, 0)
    const max = total * 4
    const pct = Math.round((score / max) * 100)
    let level = 'Getting started'
    let summary = 'You have a solid base to build on. Focus on fundamentals and consistent practice to grow quickly.'
    if (pct >= 75) { level = 'Strong readiness'; summary = 'You’re in a strong position. A bit of focused practice on your gaps can make you highly competitive.' }
    else if (pct >= 55) { level = 'On the right track'; summary = 'You have good momentum. Prioritize your key gaps and build a couple of strong projects to stand out.' }
    return { score, max, pct, level, summary }
  }, [answers, total])

  const select = (qId: number, score: number) => setAnswers((a) => ({ ...a, [qId]: score }))
  const next = () => {
    if (index < total - 1) setIndex((i) => i + 1)
    else setFinished(true)
  }
  const prev = () => setIndex((i) => Math.max(0, i - 1))

  const reset = () => { setStarted(true); setIndex(0); setAnswers({}); setFinished(false) }

  if (!started) {
    return (
      <div className="space-y-6 animate-fade-up">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="p-8 sm:p-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <Sparkles className="h-3.5 w-3.5" /> AI-powered assessment
                </div>
                <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground">Discover your career readiness</h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Answer a few quick questions about your skills, projects, and goals. We’ll calculate your readiness score and highlight exactly where to focus.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[{ k: '6', v: 'Questions' }, { k: '5 min', v: 'To complete' }, { k: 'Personalized', v: 'Insights' }].map((i) => (
                    <div key={i.v} className="rounded-2xl border border-border bg-muted/30 p-4">
                      <p className="text-xl font-bold text-foreground">{i.k}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{i.v}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => setStarted(true)}>Start assessment <ArrowRight className="h-4 w-4" /></Button>
                  <p className="flex items-center text-sm text-muted-foreground">No wrong answers — just be honest.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your skill snapshot</CardTitle>
              <CardDescription>Current levels vs. target role</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillRadar}>
                    <PolarGrid stroke="#e9eaf2" />
                    <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: '#6b7280' }} />
                    <Radar name="You" dataKey="current" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
                    <Radar name="Target" dataKey="target" stroke="#a5b4fc" fill="#a5b4fc" fillOpacity={0.1} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-muted-foreground text-center">Take the assessment to refine this snapshot.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (finished) {
    return (
      <div className="space-y-6 animate-fade-up">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <Card className="overflow-hidden">
            <CardContent className="p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> Assessment complete
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground">Your readiness score</h2>
              <div className="mt-8 flex items-end gap-4">
                <div className="text-6xl font-extrabold tracking-tight text-primary">{result.pct}%</div>
                <div className="pb-2">
                  <Badge variant={result.pct >= 70 ? 'success' : 'warning'}>{result.level}</Badge>
                </div>
              </div>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">{result.summary}</p>
              <div className="mt-8 space-y-4">
                {[
                  { label: 'Technical foundation', value: Math.min(95, result.pct + 6) },
                  { label: 'Project readiness', value: Math.max(35, result.pct - 4) },
                  { label: 'Interview confidence', value: Math.max(30, result.pct - 8) },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted-foreground">{r.label}</span><span className="font-semibold text-foreground">{r.value}%</span></div>
                    <Progress value={r.value} className="h-2" />
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button onClick={reset}>Retake assessment</Button>
                <Button variant="outline" onClick={() => window.location.assign('/app/roadmap')}>View my roadmap</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommended focus areas</CardTitle>
              <CardDescription>Based on your answers, here’s where to invest your time.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: 'Data Structures & Algorithms', priority: 'High priority', desc: 'Strengthen problem-solving patterns to perform well in technical rounds.', color: 'text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-300' },
                { title: 'SQL & Databases', priority: 'High priority', desc: 'A must-have for most SDE and analyst roles. Build hands-on query confidence.', color: 'text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-300' },
                { title: 'Projects & Portfolio', priority: 'Medium', desc: 'Add one solid, well-documented project that shows real-world skills.', color: 'text-amber-700 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-300' },
                { title: 'Communication & HR prep', priority: 'Medium', desc: 'Practice telling your story clearly and confidently.', color: 'text-amber-700 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-300' },
              ].map((f) => (
                <div key={f.title} className="rounded-2xl border border-border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-foreground">{f.title}</p>
                    <span className={cn('shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold', f.color)}>{f.priority}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const selected = answers[current.id]

  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-fade-up">
      <Card>
        <CardContent className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Question {index + 1} of {total}</p>
              <p className="mt-1 text-sm text-muted-foreground">Category: <span className="font-medium text-foreground">{current.category}</span></p>
            </div>
            <Badge variant="outline">{Math.round(progress)}% complete</Badge>
          </div>
          <Progress value={progress} className="mt-4 h-2" />

          <h2 className="mt-8 text-2xl font-bold leading-snug tracking-tight text-foreground">{current.question}</h2>

          <div className="mt-6 space-y-3">
            {current.options.map((opt) => {
              const active = selected === opt.score
              return (
                <button
                  key={opt.label}
                  onClick={() => select(current.id, opt.score)}
                  className={cn(
                    'flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all',
                    active ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border bg-white hover:border-primary/30 hover:bg-muted/40 dark:bg-white/5',
                  )}
                >
                  <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full border', active ? 'border-primary bg-primary' : 'border-slate-300 bg-white dark:bg-transparent')}>
                    {active && <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                  <span className={cn('text-sm font-medium', active ? 'text-foreground' : 'text-muted-foreground')}>{opt.label}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-6">
            <Button variant="ghost" onClick={prev} disabled={index === 0}><ArrowLeft className="h-4 w-4" /> Back</Button>
            <Button onClick={next} disabled={selected === undefined}>
              {index === total - 1 ? 'See my results' : 'Next'} <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
