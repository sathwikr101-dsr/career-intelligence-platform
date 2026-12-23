import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, GraduationCap, Target, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'
import { Brand } from '@/components/layout/Brand'

const steps = [
  { id: 'basics', title: 'Your basics', icon: GraduationCap },
  { id: 'goals', title: 'Career goals', icon: Target },
  { id: 'skills', title: 'Skills & interests', icon: Wrench },
]

const roleOptions = ['Software Developer', 'Frontend Engineer', 'Backend Engineer', 'Data Analyst', 'Full Stack Developer', 'QA / Test Engineer']
const interestOptions = ['Web Development', 'Data & AI', 'Mobile Apps', 'Cloud & DevOps', 'Product Engineering', 'Cybersecurity']
const skillOptions = ['Python', 'Java', 'JavaScript', 'React', 'SQL', 'Git', 'DSA', 'Node.js', 'HTML/CSS', 'TypeScript']

export function OnboardingPage() {
  const navigate = useNavigate()
  const { user, setUser } = useApp()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: user.name,
    college: user.college,
    gradYear: user.gradYear,
    location: user.location,
    targetRole: user.targetRole,
    experience: 'Fresher / Student',
    bio: user.bio,
    interests: ['Web Development', 'Data & AI'],
    skills: ['Python', 'Java', 'JavaScript', 'Git'],
  })

  const toggle = (key: 'interests' | 'skills', value: string) => {
    setForm((f) => {
      const has = f[key].includes(value)
      return { ...f, [key]: has ? f[key].filter((v) => v !== value) : [...f[key], value] }
    })
  }

  const canNext = () => {
    if (step === 0) return form.name && form.college && form.gradYear
    if (step === 1) return form.targetRole
    return form.skills.length > 0
  }

  const finish = () => {
    setUser((u) => ({
      ...u,
      name: form.name,
      firstName: form.name.split(' ')[0] || u.firstName,
      college: form.college,
      gradYear: form.gradYear,
      location: form.location,
      targetRole: form.targetRole,
      bio: form.bio,
      onboarded: true,
    }))
    navigate('/app/dashboard')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-[0.14]" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between">
          <Brand />
          <button onClick={() => navigate('/app/dashboard')} className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Skip for now
          </button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Stepper */}
          <div>
            <p className="text-sm font-semibold text-primary">Personalize your experience</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground">Let’s set up your profile</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">This helps us tailor your roadmap, assessments, and job matches.</p>

            <div className="mt-8 space-y-3">
              {steps.map((s, i) => {
                const Icon = s.icon
                const done = i < step
                const active = i === step
                return (
                  <div key={s.id} className={cn('flex items-center gap-3 rounded-xl px-3 py-3 transition', active ? 'bg-primary/10' : '')}>
                    <div className={cn('flex h-9 w-9 items-center justify-center rounded-xl border text-sm font-semibold',
                      done ? 'bg-emerald-500 border-emerald-500 text-white' : active ? 'bg-primary text-primary-foreground border-primary' : 'bg-white border-border text-muted-foreground dark:bg-white/5')}>
                      {done ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className={cn('text-sm font-semibold', active ? 'text-foreground' : 'text-muted-foreground')}>{s.title}</p>
                      <p className="text-xs text-muted-foreground">Step {i + 1} of {steps.length}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border border-border/80 bg-card/80 p-6 shadow-panel backdrop-blur-sm sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Step {step + 1} / {steps.length}</p>
              <h2 className="mt-2 text-xl font-bold text-foreground">{steps[step].title}</h2>
            </div>

            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="college">College / University</Label>
                  <Input id="college" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} placeholder="e.g. NIT Karnataka" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gradYear">Graduation year</Label>
                  <Input id="gradYear" value={form.gradYear} onChange={(e) => setForm({ ...form, gradYear: e.target.value })} placeholder="2026" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Preferred location</Label>
                  <Input id="location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Bengaluru, India" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="exp">Current status</Label>
                  <select id="exp" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="flex h-10 w-full rounded-xl border border-input bg-white px-3.5 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-white/5">
                    <option>Fresher / Student</option>
                    <option>0-1 years experience</option>
                    <option>1-3 years experience</option>
                    <option>3+ years experience</option>
                  </select>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label>What role are you aiming for?</Label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {roleOptions.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setForm({ ...form, targetRole: r })}
                        className={cn('rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all',
                          form.targetRole === r ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary' : 'border-border bg-white hover:border-primary/40 hover:bg-muted/50 dark:bg-white/5')}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">A short bio (optional)</Label>
                  <Textarea id="bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Tell us a bit about yourself and what you're looking for..." className="min-h-[110px]" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label>Your interests</Label>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((it) => {
                      const active = form.interests.includes(it)
                      return (
                        <button key={it} type="button" onClick={() => toggle('interests', it)}
                          className={cn('rounded-full border px-4 py-2 text-sm font-medium transition',
                            active ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-white text-muted-foreground hover:border-primary/40 dark:bg-white/5')}>
                          {it}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div className="space-y-3">
                  <Label>Your current skills</Label>
                  <div className="flex flex-wrap gap-2">
                    {skillOptions.map((sk) => {
                      const active = form.skills.includes(sk)
                      return (
                        <button key={sk} type="button" onClick={() => toggle('skills', sk)}
                          className={cn('rounded-full border px-4 py-2 text-sm font-medium transition',
                            active ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-white text-muted-foreground hover:border-primary/40 dark:bg-white/5')}>
                          {sk}
                        </button>
                      )
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground">Pick at least one. You can update these later.</p>
                </div>
              </div>
            )}

            <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-6">
              <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              {step < steps.length - 1 ? (
                <Button onClick={() => setStep((s) => s + 1)} disabled={!canNext()}>
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={finish} disabled={!canNext()}>
                  Finish setup <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
