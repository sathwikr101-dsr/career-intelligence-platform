import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BarChart3, BookOpen, Briefcase, CheckCircle2, MessageSquare, Sparkles, Star, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useApp } from '@/lib/app-context'
import { Brand } from '@/components/layout/Brand'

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
  { name: 'Rahul Mehta', role: 'SDE at Razorpay', quote: 'CareerTech.AI showed me exactly what I was missing. The roadmap kept me focused and I landed my first SDE role in 2 months.', avatar: 'RM' },
  { name: 'Sneha Kapoor', role: 'Frontend Engineer', quote: 'The resume analyzer and job matching were spot on. It felt like having a personal career coach.', avatar: 'SK' },
  { name: 'Arjun Nair', role: 'Data Analyst at Swiggy', quote: 'I loved how clear the skill gap analysis was. No fluff — just a plan that actually worked.', avatar: 'AN' },
]

const readinessRows = [
  { label: 'Technical Skills', value: 76, bar: 'from-[#ff9b7a] to-[#f47c5c]' },
  { label: 'Projects & Portfolio', value: 68, bar: 'from-[#f2b56b] to-[#e89b4f]' },
  { label: 'Aptitude', value: 81, bar: 'from-[#ffb08f] to-[#f47c5c]' },
  { label: 'Communication', value: 64, bar: 'from-[#f2b56b] to-[#f47c5c]' },
]

export function LandingPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useApp()

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-[0.18]" />
        <div className="absolute -top-40 right-[-8%] h-[520px] w-[520px] rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute bottom-[10%] left-[-10%] h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-[#070d18]/80 backdrop-blur-xl">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center">
            <Brand />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition hover:text-foreground">Features</a>
            <a href="#how" className="transition hover:text-foreground">How it works</a>
            <a href="#stories" className="transition hover:text-foreground">Stories</a>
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
      <section className="relative">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Your AI-powered career companion
            </div>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              AI-Powered Career Clarity.
              <br />
              <span className="text-gradient-coral">Smarter Moves. Stronger Futures.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              CareerTech.AI helps you understand your strengths, close skill gaps, and discover the right opportunities — with a personalized plan built just for you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => navigate('/register')} className="h-12 px-7 text-base">
                Start for free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/login')} className="h-12 border-border/80 bg-white/[0.03] px-7 text-base">
                I have an account
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {['Personalized roadmap', 'Smart job matches', 'AI resume feedback'].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="card-glow relative rounded-[28px] border border-border/80 bg-card/80 p-5 shadow-panel backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-border/70 pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Your readiness</p>
                  <p className="mt-1 font-display text-3xl font-semibold text-foreground">
                    72% <span className="font-sans text-xs font-semibold text-primary">+6% this month</span>
                  </p>
                </div>
                <div className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">On track</div>
              </div>
              <div className="mt-5 space-y-3.5">
                {readinessRows.map((r) => (
                  <div key={r.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-muted-foreground">{r.label}</span>
                      <span className="font-semibold text-foreground">{r.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/[0.06]">
                      <div className={`h-2 rounded-full bg-gradient-to-r ${r.bar}`} style={{ width: `${r.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#f3ead8] bg-[#f3ead8] p-4 text-[#132033]">
                  <p className="text-[11px] font-semibold text-[#5b5548]">Top match</p>
                  <p className="mt-1 font-display text-lg font-semibold leading-tight text-[#101827]">SDE @ Razorpay</p>
                  <p className="mt-1 text-sm font-bold text-primary">92% match</p>
                </div>
                <div className="rounded-2xl border border-border/80 bg-white/[0.03] p-4">
                  <p className="text-[11px] font-semibold text-muted-foreground">Next task</p>
                  <p className="mt-1 font-display text-lg font-semibold leading-tight text-foreground">Solve 5 DSA problems</p>
                  <p className="mt-1 text-sm font-medium text-primary">Due today</p>
                </div>
              </div>
            </div>
            {/* floating badge */}
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-border/80 bg-card/95 p-4 shadow-panel backdrop-blur-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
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
      <section className="relative border-y border-border/60 bg-white/[0.02] py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 text-sm font-medium text-muted-foreground sm:px-6">
          <span>Trusted by students aiming for</span>
          {['Google', 'Microsoft', 'Razorpay', 'Swiggy', 'Freshworks', 'Atlassian'].map((c) => (
            <span key={c} className="font-display text-lg font-semibold tracking-tight text-foreground/45">{c}</span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Everything you need</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
            One platform for your entire career journey
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            From self-discovery to job offer — CareerTech.AI guides you at every step.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card/70 p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative border-y border-border/60 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">How it works</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Simple. Personal. Effective.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/70 p-7 shadow-soft">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-display text-sm font-bold text-primary-foreground">{s.num}</span>
                <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="stories" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Success stories</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Built for ambitious students</h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border/80 bg-card/70 p-6 shadow-soft">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">“{t.quote}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">{t.avatar}</div>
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
      <section className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="card-glow relative overflow-hidden rounded-[28px] border border-primary/20 bg-gradient-to-br from-[#1b2234] via-[#121a2b] to-[#1e1720] px-6 py-14 text-center shadow-panel sm:px-8">
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
          <p className="relative text-xs font-semibold uppercase tracking-[0.24em] text-primary">Start your next chapter</p>
          <h2 className="relative mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Ready to take control of your career?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Join thousands of students using CareerTech.AI to get job-ready with clarity and confidence.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Button size="lg" onClick={() => navigate('/register')} className="h-12 px-8 text-base">
              Create your free account <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-border/70 bg-[#070d18]/60 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <Brand markClassName="h-7 w-7" textClassName="text-[15px]" />
          <p>© {new Date().getFullYear()} CareerTech.AI. Built to help you grow.</p>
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
