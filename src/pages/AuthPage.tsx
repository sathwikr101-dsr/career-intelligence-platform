import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useApp } from '@/lib/app-context'
import { Brand } from '@/components/layout/Brand'

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const navigate = useNavigate()
  const { login } = useApp()
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: 'ananya.rao@email.com',
    password: 'password123',
    confirm: '',
  })
  const [error, setError] = useState('')

  const isLogin = mode === 'login'

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) {
      setError('Please fill in all required fields.')
      return
    }
    if (!isLogin && !form.name) {
      setError('Please enter your full name.')
      return
    }
    if (!isLogin && form.password.length < 6) {
      setError('Password should be at least 6 characters.')
      return
    }
    if (!isLogin && form.confirm && form.confirm !== form.password) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      login(form.email, form.name || undefined)
      setLoading(false)
      navigate(isLogin ? '/app/dashboard' : '/onboarding')
    }, 700)
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="relative mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        {/* Left panel */}
        <div className="relative hidden overflow-hidden border-r border-border/70 bg-[#080e1a] p-10 lg:flex lg:flex-col lg:justify-between">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid opacity-25" />
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -left-16 bottom-0 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
          </div>
          <Link to="/" className="relative flex items-center">
            <Brand />
          </Link>

          <div className="relative max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Your career, clarified</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground">
              AI-Powered Career Clarity. <span className="text-primary">Smarter Moves.</span> Stronger Futures.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Assess your skills, get a personalized roadmap, and discover jobs that truly fit you.
            </p>
            <div className="mt-10 space-y-4">
              {[
                'AI-powered career readiness assessment',
                'Personalized learning roadmap',
                'Smart job recommendations & resume feedback',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm text-foreground/85">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-2xl border border-border/80 bg-white/[0.03] p-5 backdrop-blur">
            <p className="text-sm leading-relaxed text-foreground/85">“CareerTech.AI gave me clarity when I felt lost. I knew exactly what to learn next.”</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">RM</div>
              <div>
                <p className="text-sm font-semibold text-foreground">Rahul Mehta</p>
                <p className="text-xs text-muted-foreground">SDE at Razorpay</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="relative flex items-center justify-center px-4 py-10 sm:px-8">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12] lg:hidden" />
          <div className="relative w-full max-w-md">
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <Link to="/" className="flex items-center">
                <Brand markClassName="h-8 w-8" textClassName="text-base" />
              </Link>
              <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">Home</Link>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{isLogin ? 'Welcome back' : 'Get started'}</p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground">
                {isLogin ? 'Sign in to your account' : 'Create your account'}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {isLogin ? 'Pick up right where you left off.' : 'Start building your career plan in minutes.'}
              </p>
            </div>

            {/* Social auth */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => { login('ananya.rao@email.com'); navigate('/app/dashboard') }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-white/[0.03] px-4 text-sm font-medium text-foreground shadow-sm transition hover:border-primary/30 hover:bg-white/[0.06]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC5E" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google
              </button>
              <button
                type="button"
                onClick={() => { login('ananya.rao@email.com'); navigate('/app/dashboard') }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-white/[0.03] px-4 text-sm font-medium text-foreground shadow-sm transition hover:border-primary/30 hover:bg-white/[0.06]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                GitHub
              </button>
            </div>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium text-muted-foreground">or continue with email</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" placeholder="Ananya Rao" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  {isLogin && <button type="button" className="text-xs font-medium text-primary hover:underline">Forgot password?</button>}
                </div>
                <div className="relative">
                  <Input id="password" type={showPw ? 'text' : 'password'} placeholder="Enter your password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="pr-10" />
                  <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirm">Confirm password</Label>
                  <Input id="confirm" type="password" placeholder="Re-enter password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
                </div>
              )}

              {error && <p className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p>}

              <Button type="submit" className="h-11 w-full" disabled={loading}>
                {loading ? 'Please wait...' : isLogin ? 'Sign in' : 'Create account'}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <Link to={isLogin ? '/register' : '/login'} className="font-semibold text-primary hover:underline">
                {isLogin ? 'Create one' : 'Sign in'}
              </Link>
            </p>

            <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
              By continuing, you agree to our <span className="underline underline-offset-2">Terms</span> and <span className="underline underline-offset-2">Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
