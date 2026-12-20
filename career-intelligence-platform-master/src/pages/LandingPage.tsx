import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BarChart3, BookOpen, Briefcase, CheckCircle2, MessageSquare, Sparkles, Star, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

const features = [
  { icon: Target, title: 'AI Career Assessment', desc: 'Understand your strengths, gaps, and readiness with a smart, personalized assessment.' },
  { icon: MapIcon, title: 'Personalized Roadmap', desc: 'Get a clear step-by-step plan with courses, projects, and milestones tailored to you.' },
  { icon: Briefcase, title: 'Smart Job Matching', desc: 'Discover roles that actually fit your skills, goals, and experience level.' },
  { icon: FileTextIcon, title: 'Resume Analyzer', desc: 'Get actionable feedback to make your resume ATS-friendly and recruiter-ready.' },
  { icon: BarChart3, title: 'Application Tracker', desc: 'Track every application from saved to offer in a clean, visual pipeline.' },
  { icon: MessageSquare, title: 'AI Career Coach', desc: 'Ask questions anytime and get practical guidance to move your career forward.' },
]

function MapIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.5 6 9.5 4 3 6v14l6.5-2 5 2 6.5-2V4l-6.5 2Z" />
      <path d="M9.5 4v14" />
      <path d="M14.5 6v14" />
    </svg>
  )
}
function FileTextIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" />
    </svg>
  )
}

const steps = [
  { num: '01', title: 'Create your profile', desc: 'Tell us about your education, skills, and the role you want.' },
  { num: '02', title: 'Get your AI plan', desc: 'We analyze your profile and build a personalized roadmap and job matches.' },
  { num: '03', title: 'Land the right job', desc: 'Follow the plan, track applications, and grow with confidence.' },
]

const testimonials = [
  { name: 'Rahul Mehta', role: 'SDE at Razorpay', quote: 'CareerPath AI showed me exactly what I was missing. The roadmap kept me focused and I landed my first SDE role in 2 months.', avatar: 'RM' },
  { name: 'Sneha Kapoor', role: 'Frontend Engineer', quote: 'The resume analyzer and job matching were spot on. It felt like having a personal career coach.', avatar: 'SK' },
  { name: 'Arjun Nair', role: 'Data Analyst at Swiggy', quote: 'I loved how clear the skill gap analysis was. No fluff — just a plan that actually worked.', avatar: 'AN' },
]

export function LandingPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useApp()

  return (
    <div className="min-h-screen bg-[#FAFAFF] text-foreground dark:bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-white/80 backdrop-blur-xl dark:bg-background/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">CareerPath AI</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#how" className="hover:text-foreground transition">How it works</a>
            <a href="#stories" className="hover:text-foreground transition">Stories</a>
          </nav>
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Button onClick={() => navigate('/app/dashboard')}>Go to dashboard</Button>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate('/login')} className="hidden sm:inline-flex">Log in</Button>
                <Button onClick={() => navigate('/register')}>Get started <ArrowRight className="h-4 w-4" /></Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-200/50 blur-3xl" />
          <div className="absolute top-40 right-[10%] h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="absolute -bottom-10 left-[10%] h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Your AI-powered career companion
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl text-balance">
              Build the career you <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">actually want.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              CareerPath AI helps you understand your strengths, close skill gaps, and discover the right opportunities — with a personalized plan built just for you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => navigate('/register')} className="h-12 px-7 text-base">
                Start for free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/login')} className="h-12 px-7 text-base bg-white/70">
                I have an account
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
              {['Personalized roadmap', 'Smart job matches', 'AI resume feedback'].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="rounded-3xl border border-white/80 bg-white/80 p-5 shadow-[0_20px_60px_rgba(79,70,229,0.12)] backdrop-blur-xl dark:bg-card/80 dark:border-border">
              <div className="flex items-center justify-between border-b border-border/70 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your readiness</p>
                  <p className="mt-1 text-2xl font-bold text-foreground">72% <span className="text-sm font-medium text-emerald-600">+6% this month</span></p>
                </div>
                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">On track</div>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  { label: 'Technical Skills', v: 76, c: 'bg-indigo-500' },
                  { label: 'Projects & Portfolio', v: 68, c: 'bg-violet-500' },
                  { label: 'Aptitude', v: 81, c: 'bg-sky-500' },
                  { label: 'Communication', v: 64, c: 'bg-amber-400' },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-600">{r.label}</span>
                      <span className="font-semibold text-slate-800">{r.v}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className={cn(`h-2 rounded-full ${r.c}`)} style={{ width: `${r.v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-indigo-50/70 p-4">
                  <p className="text-xs font-medium text-muted-foreground">Top match</p>
                  <p className="mt-1 font-semibold text-foreground">SDE @ Razorpay</p>
                  <p className="mt-1 text-sm font-bold text-primary">92% match</p>
                </div>
                <div className="rounded-2xl bg-violet-50/70 p-4">
                  <p className="text-xs font-medium text-muted-foreground">Next task</p>
                  <p className="mt-1 font-semibold text-foreground">Solve 5 DSA problems</p>
                  <p className="mt-1 text-sm font-medium text-amber-600">Due today</p>
                </div>
              </div>
            </div>
            {/* floating badge */}
            <div className="absolute -left-4 -bottom-4 hidden rounded-2xl border border-border bg-white p-4 shadow-card sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Roadmap on track</p>
                  <p className="text-xs text-muted-foreground">4-day learning streak 🔥</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-border/60 bg-white/60 py-8 dark:bg-transparent">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 text-sm font-medium text-muted-foreground sm:px-6">
          <span className="text-slate-500">Trusted by students aiming for</span>
          {['Google', 'Microsoft', 'Razorpay', 'Swiggy', 'Freshworks', 'Atlassian'].map((c) => (
            <span key={c} className="font-semibold tracking-tight text-slate-400">{c}</span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Everything you need</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">One platform for your entire career journey</h2>
          <p className="mt-4 text-lg text-muted-foreground">From self-discovery to job offer — CareerPath AI guides you at every step.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="group rounded-2xl border border-border bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:bg-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-white/70 py-20 dark:bg-transparent border-y border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">How it works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Simple. Personal. Effective.</h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="relative rounded-2xl border border-border bg-white p-7 shadow-soft dark:bg-card">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">{s.num}</span>
                <h3 className="mt-5 text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="stories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Success stories</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Built for ambitious students</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-white p-6 shadow-soft dark:bg-card">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">“{t.quote}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{t.avatar}</div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-14 text-center text-white shadow-[0_20px_60px_rgba(79,70,229,0.35)]">
          <div className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">Ready to take control of your career?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-indigo-100">Join thousands of students using CareerPath AI to get job-ready with clarity and confidence.</p>
          <div className="relative mt-8 flex justify-center">
            <Button size="lg" variant="secondary" onClick={() => navigate('/register')} className="h-12 px-8 text-base text-indigo-700 hover:bg-white">
              Create your free account <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/70 bg-white/60 py-10 dark:bg-transparent">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="h-4 w-4" /></div>
            <span className="font-semibold text-foreground">CareerPath AI</span>
          </div>
          <p>© {new Date().getFullYear()} CareerPath AI. Built to help you grow.</p>
          <div className="flex gap-5">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <button onClick={() => navigate('/login')} className="hover:text-foreground">Sign in</button>
          </div>
        </div>
      </footer>
    </div>
  )
}


