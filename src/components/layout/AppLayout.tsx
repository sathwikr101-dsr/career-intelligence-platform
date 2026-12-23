import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react'
import { cn, initials } from '@/lib/utils'
import { navItems, notifications } from '@/lib/data'
import { useApp } from '@/lib/app-context'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Brand } from '@/components/layout/Brand'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/app/dashboard': {
    title: 'Career Intelligence Command Center',
    subtitle: 'Your personalized command center for career clarity, smarter moves, and stronger futures.',
  },
  '/app/assessment': { title: 'Career Assessment', subtitle: 'Evaluate your strengths, gaps, and readiness.' },
  '/app/roadmap': { title: 'Career Roadmap', subtitle: 'Your personalized plan to get job-ready.' },
  '/app/jobs': { title: 'AI Job Recommendations', subtitle: 'Roles matched to your skills and goals.' },
  '/app/resume': { title: 'Resume Analyzer', subtitle: 'Improve your resume with AI-powered feedback.' },
  '/app/tracker': { title: 'Application Tracker', subtitle: 'Track every application in one place.' },
  '/app/chatbot': { title: 'AI Career Coach', subtitle: 'Get guidance, answers, and next steps.' },
  '/app/profile': { title: 'Profile & Settings', subtitle: 'Manage your account and preferences.' },
}

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showNotifs, setShowNotifs] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout, theme, toggleTheme } = useApp()

  const meta = pageTitles[location.pathname] || { title: 'CareerTech.AI', subtitle: '' }
  const isDashboard = location.pathname === '/app/dashboard'
  const unread = notifications.filter((n) => n.unread).length

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar / brand rail */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[286px] flex-col overflow-hidden border-r border-border/70 bg-[#070d18]/95 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {/* Decorative rail background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute inset-0 bg-grid opacity-[0.22]" />
          <svg className="absolute bottom-0 left-0 h-56 w-full opacity-80" viewBox="0 0 286 220" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="rail-wave" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f47c5c" stopOpacity="0" />
                <stop offset="50%" stopColor="#f47c5c" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#f2b56b" stopOpacity="0.15" />
              </linearGradient>
              <radialGradient id="rail-glow" cx="50%" cy="100%" r="70%">
                <stop offset="0%" stopColor="#f47c5c" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#f47c5c" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="150" cy="220" rx="190" ry="120" fill="url(#rail-glow)" />
            <path d="M-30 190 C 45 130, 120 180, 310 80" stroke="url(#rail-wave)" strokeWidth="1.2" />
            <path d="M-30 204 C 60 146, 135 196, 310 108" stroke="url(#rail-wave)" strokeWidth="1" opacity="0.7" />
            <path d="M-30 218 C 72 166, 150 210, 310 136" stroke="url(#rail-wave)" strokeWidth="0.8" opacity="0.45" />
            {Array.from({ length: 18 }).map((_, i) => (
              <circle
                key={i}
                cx={18 + i * 15}
                cy={188 - Math.sin(i * 0.55) * 34 - i * 3.2}
                r={i % 3 === 0 ? 1.6 : 1}
                fill="#ff9b7a"
                opacity={0.25 + (i % 5) * 0.12}
              />
            ))}
          </svg>
        </div>

        <div className="relative z-10 flex h-16 items-center justify-between border-b border-border/60 px-5">
          <button onClick={() => navigate('/app/dashboard')} className="flex items-center text-left">
            <Brand />
          </button>
          <button className="rounded-lg p-2 text-muted-foreground hover:bg-white/5 hover:text-foreground lg:hidden" onClick={() => setMobileOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative z-10 px-5 pb-1 pt-5">
          <p className="font-display text-[21px] font-medium leading-[1.28] text-foreground">
            <span className="text-primary">AI-Powered</span>
            <br />
            Career Clarity.
            <br />
            Smarter Moves.
            <br />
            Stronger Futures.
          </p>
          <div className="mt-3 h-px w-9 bg-primary/80" />
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
            Real-time intelligence.
            <br />
            Personalized guidance.
            <br />
            Better career outcomes.
          </p>
        </div>

        <nav className="relative z-10 flex-1 overflow-y-auto px-3 py-4 scrollbar-none">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80">Workspace</p>
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'border-primary/20 bg-primary/10 text-primary shadow-[inset_0_0_24px_rgba(244,124,92,0.08)]'
                        : 'border-transparent text-muted-foreground hover:border-border/70 hover:bg-white/[0.04] hover:text-foreground',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={cn('h-[17px] w-[17px] transition-colors', isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground')} />
                      <span>{item.label}</span>
                      {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(244,124,92,0.9)]" />}
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>
        </nav>

        <div className="relative z-10 border-t border-border/60 p-4">
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-3.5">
            <p className="text-xs font-semibold text-foreground">Pro tip</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">Complete your assessment to unlock a personalized roadmap.</p>
            <Button size="sm" className="mt-3 h-8 w-full" onClick={() => { navigate('/app/assessment'); setMobileOpen(false) }}>
              Take assessment
            </Button>
          </div>
          <div className="mt-3 flex items-center gap-3 px-1">
            <Avatar className="h-9 w-9 border border-primary/20">
              <AvatarFallback>{initials(user.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">{user.targetRole}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="lg:pl-[286px]">
        <div className="min-h-screen p-0 lg:p-4">
          <div className="relative flex min-h-screen flex-col overflow-hidden border border-border/70 bg-card/25 backdrop-blur-xl lg:min-h-[calc(100vh-2rem)] lg:rounded-[28px] lg:shadow-panel">
            {/* Decorative glows */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute inset-x-0 top-0 h-64 bg-grid opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
            </div>

            {/* Topbar */}
            <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/60 bg-[#080e1a]/75 px-4 backdrop-blur-xl sm:px-6">
              <button className="rounded-lg p-2 text-muted-foreground hover:bg-white/5 hover:text-foreground lg:hidden" onClick={() => setMobileOpen(true)}>
                <Menu className="h-5 w-5" />
              </button>

              <button onClick={() => navigate('/app/dashboard')} className="flex items-center md:hidden">
                <Brand markClassName="h-7 w-7" textClassName="text-[15px]" />
              </button>
              <div className="hidden items-center md:flex">
                <Brand markClassName="h-7 w-7" textClassName="text-[15px]" />
              </div>

              <div className="hidden flex-1 justify-center px-4 lg:flex">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    placeholder="Search anything..."
                    className="h-9 w-full rounded-full border border-border/80 bg-white/[0.03] pl-9 pr-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const v = (e.target as HTMLInputElement).value.toLowerCase()
                        if (v.includes('job')) navigate('/app/jobs')
                        else if (v.includes('resume')) navigate('/app/resume')
                        else if (v.includes('road')) navigate('/app/roadmap')
                        else if (v.includes('assess')) navigate('/app/assessment')
                        else if (v.includes('profile')) navigate('/app/profile')
                        else if (v.includes('track')) navigate('/app/tracker')
                        else navigate('/app/dashboard')
                        ;(e.target as HTMLInputElement).value = ''
                      }
                    }}
                  />
                </div>
              </div>

              <div className="ml-auto flex items-center gap-1 sm:gap-2">
                <button
                  onClick={() => navigate('/app/dashboard')}
                  className="hidden h-9 items-center gap-2 rounded-full border border-border/80 bg-white/[0.03] px-4 text-xs font-medium text-muted-foreground transition hover:border-primary/30 hover:text-foreground xl:inline-flex"
                >
                  Your Dashboard
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>

                <button
                  onClick={toggleTheme}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition hover:border-primary/30 hover:bg-white/5 hover:text-foreground"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="h-[17px] w-[17px]" /> : <Moon className="h-[17px] w-[17px]" />}
                </button>

                <div className="relative">
                  <button
                    onClick={() => { setShowNotifs((s) => !s); setShowUserMenu(false) }}
                    className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition hover:border-primary/30 hover:bg-white/5 hover:text-foreground"
                    aria-label="Notifications"
                  >
                    <Bell className="h-[17px] w-[17px]" />
                    {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-[#080e1a]" />}
                  </button>
                  {showNotifs && (
                    <div className="absolute right-0 top-12 w-80 rounded-2xl border border-border bg-card p-2 shadow-panel animate-fade-up">
                      <div className="flex items-center justify-between px-2 py-2">
                        <p className="text-sm font-semibold">Notifications</p>
                        <span className="text-xs text-muted-foreground">{unread} new</span>
                      </div>
                      <div className="space-y-1">
                        {notifications.map((n) => (
                          <div key={n.id} className={cn('rounded-xl px-3 py-2.5', n.unread ? 'bg-primary/[0.07]' : 'hover:bg-white/5')}>
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-medium text-foreground">{n.title}</p>
                              <span className="shrink-0 text-[10px] text-muted-foreground">{n.time}</span>
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{n.message}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative ml-0.5">
                  <button
                    onClick={() => { setShowUserMenu((s) => !s); setShowNotifs(false) }}
                    className="flex items-center gap-2 rounded-full border border-border/70 py-1 pl-1 pr-2.5 transition hover:border-primary/30 hover:bg-white/5"
                  >
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="text-[11px]">{initials(user.name)}</AvatarFallback>
                    </Avatar>
                    <span className="hidden text-sm font-medium text-foreground sm:block">{user.firstName}</span>
                    <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
                  </button>
                  {showUserMenu && (
                    <div className="absolute right-0 top-12 w-56 rounded-2xl border border-border bg-card p-1.5 shadow-panel animate-fade-up">
                      <div className="mb-1 border-b border-border/70 px-3 py-2">
                        <p className="text-sm font-semibold">{user.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                      </div>
                      <button onClick={() => { navigate('/app/profile'); setShowUserMenu(false) }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-white/5">
                        <span>Profile & settings</span>
                      </button>
                      <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10">
                        <LogOut className="h-4 w-4" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </header>

            {/* Page header */}
            <div className={cn('relative border-b border-border/50 px-4 sm:px-8', isDashboard ? 'py-7 text-center' : 'py-6')}>
              {isDashboard ? (
                <>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">Career Intelligence</p>
                  <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[42px]">
                    {meta.title}
                  </h1>
                  <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">{meta.subtitle}</p>
                </>
              ) : (
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">CareerTech.AI</p>
                    <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-foreground">{meta.title}</h1>
                    <p className="mt-1.5 text-sm text-muted-foreground">{meta.subtitle}</p>
                  </div>
                  <div className="hidden h-px w-32 bg-gradient-to-r from-primary/60 to-transparent sm:block" />
                </div>
              )}
            </div>

            {/* Content */}
            <main className="relative mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-8">
              <Outlet />
            </main>

            {/* Footer */}
            <footer className="relative border-t border-border/60 px-4 py-4 sm:px-8">
              <div className="flex flex-col gap-3 text-[11px] text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  Secure. Private. Built for Your Success.
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-white/[0.03] px-2.5 py-1">
                    <Sparkles className="h-3 w-3 text-primary" /> AI-Powered Insights
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-white/[0.03] px-2.5 py-1">
                    <TrendingUp className="h-3 w-3 text-primary" /> Real-time Market Data
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-white/[0.03] px-2.5 py-1">
                    <Globe className="h-3 w-3 text-primary" /> Personalized for You
                  </span>
                </div>
                <span>
                  Built by <span className="font-semibold text-primary">InitializeAI</span>
                </span>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  )
}
