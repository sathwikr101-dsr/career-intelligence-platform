import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { cn, initials } from '@/lib/utils'
import { navItems, notifications } from '@/lib/data'
import { useApp } from '@/lib/app-context'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/app/dashboard': { title: 'Dashboard', subtitle: 'Your career progress at a glance.' },
  '/app/assessment': { title: 'Career Assessment', subtitle: 'Evaluate your strengths and readiness.' },
  '/app/roadmap': { title: 'Career Roadmap', subtitle: 'Your personalized plan to get job-ready.' },
  '/app/jobs': { title: 'Job Recommendations', subtitle: 'Roles matched to your skills and goals.' },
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

  const meta = pageTitles[location.pathname] || { title: 'CareerPath AI', subtitle: '' }
  const unread = notifications.filter((n) => n.unread).length

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-border bg-white/95 backdrop-blur-xl transition-transform duration-300 dark:bg-[#121522]/95 lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-border/70">
          <button onClick={() => navigate('/app/dashboard')} className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-[15px] font-bold tracking-tight text-foreground leading-none">CareerPath AI</p>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Career OS</p>
            </div>
          </button>
          <button className="lg:hidden rounded-lg p-2 hover:bg-muted" onClick={() => setMobileOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/80">Workspace</p>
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
                      'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-primary/10 text-primary shadow-sm'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={cn('h-[18px] w-[18px] transition-colors', isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground')} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>
        </nav>

        <div className="border-t border-border/70 p-4">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 p-4 dark:from-indigo-500/10 dark:to-violet-500/10">
            <p className="text-sm font-semibold text-foreground">Pro tip</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Complete your assessment to unlock a personalized roadmap.</p>
            <Button size="sm" className="mt-3 w-full" onClick={() => { navigate('/app/assessment'); setMobileOpen(false) }}>
              Take assessment
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-3 px-1">
            <Avatar className="h-9 w-9">
              <AvatarFallback>{initials(user.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.targetRole}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="lg:pl-[270px]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/70 bg-background/80 px-4 backdrop-blur-xl sm:px-6">
          <button className="rounded-lg p-2 hover:bg-muted lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Search anything..."
                className="h-9 w-full rounded-xl border border-border bg-white/70 pl-9 pr-3 text-sm outline-none transition focus:ring-2 focus:ring-ring dark:bg-white/5"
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
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>

            <div className="relative">
              <button
                onClick={() => { setShowNotifs((s) => !s); setShowUserMenu(false) }}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition"
                aria-label="Notifications"
              >
                <Bell className="h-[18px] w-[18px]" />
                {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />}
              </button>
              {showNotifs && (
                <div className="absolute right-0 top-12 w-80 rounded-2xl border border-border bg-card p-2 shadow-card animate-fade-up">
                  <div className="flex items-center justify-between px-2 py-2">
                    <p className="text-sm font-semibold">Notifications</p>
                    <span className="text-xs text-muted-foreground">{unread} new</span>
                  </div>
                  <div className="space-y-1">
                    {notifications.map((n) => (
                      <div key={n.id} className={cn('rounded-xl px-3 py-2.5', n.unread ? 'bg-primary/5' : 'hover:bg-muted')}>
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

            <div className="relative ml-1">
              <button
                onClick={() => { setShowUserMenu((s) => !s); setShowNotifs(false) }}
                className="flex items-center gap-2 rounded-xl py-1 pl-1 pr-2 hover:bg-muted transition"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">{initials(user.name)}</AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium text-foreground sm:block">{user.firstName}</span>
                <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
              </button>
              {showUserMenu && (
                <div className="absolute right-0 top-12 w-56 rounded-2xl border border-border bg-card p-1.5 shadow-card animate-fade-up">
                  <div className="px-3 py-2 border-b border-border/70 mb-1">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <button onClick={() => { navigate('/app/profile'); setShowUserMenu(false) }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted">
                    <span>Profile & settings</span>
                  </button>
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10">
                    <LogOut className="h-4 w-4" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page header */}
        <div className="border-b border-border/60 bg-white/40 dark:bg-transparent">
          <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{meta.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{meta.subtitle}</p>
          </div>
        </div>

        {/* Content */}
        <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
