import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Map,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useApp } from '@/lib/app-context'
import { readinessBreakdown, skillRadar, weeklyActivity, recommendedJobs } from '@/lib/data'
import { cn, getGreeting } from '@/lib/utils'

const COLORS = ['#6366f1', '#8b5cf6', '#0ea5e9', '#10b981', '#f59e0b']

export function DashboardPage() {
  const navigate = useNavigate()
  const { user, tasks, setTasks, applications } = useApp()

  const completedTasks = tasks.filter((t) => t.done).length
  const readiness = 72
  const radialData = [{ name: 'Readiness', value: readiness, fill: '#6366f1' }]

  const appStats = useMemo(() => {
    const counts = { saved: 0, applied: 0, interview: 0, offer: 0, rejected: 0 }
    applications.forEach((a) => { counts[a.status]++ })
    return [
      { name: 'Saved', value: counts.saved, color: '#94a3b8' },
      { name: 'Applied', value: counts.applied, color: '#6366f1' },
      { name: 'Interview', value: counts.interview, color: '#8b5cf6' },
      { name: 'Offer', value: counts.offer, color: '#10b981' },
      { name: 'Rejected', value: counts.rejected, color: '#f43f5e' },
    ].filter((x) => x.value > 0)
  }, [applications])

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const topJobs = recommendedJobs.slice(0, 3)

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-[0_16px_40px_rgba(79,70,229,0.25)] sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-100">{getGreeting()}, {user.firstName} 👋</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">You're getting closer to your goal</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-indigo-100/90">
              Your profile is <span className="font-semibold text-white">{readiness}% ready</span> for <span className="font-semibold text-white">{user.targetRole}</span> roles. Keep up the momentum — small steps every day add up.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="secondary" className="text-indigo-700 hover:bg-white" onClick={() => navigate('/app/roadmap')}>
                Continue roadmap <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white" onClick={() => navigate('/app/assessment')}>
                Take assessment
              </Button>
            </div>
          </div>
          <div className="flex gap-4 sm:gap-6">
            <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
              <div className="flex items-center gap-2 text-indigo-100"><Flame className="h-4 w-4" /><span className="text-xs font-medium">Streak</span></div>
              <p className="mt-1 text-2xl font-bold">4 days</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
              <div className="flex items-center gap-2 text-indigo-100"><Target className="h-4 w-4" /><span className="text-xs font-medium">Weekly goal</span></div>
              <p className="mt-1 text-2xl font-bold">{completedTasks}/{tasks.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Sparkles} label="Career Readiness" value="72%" note="+6% this month" iconBg="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300" />
        <StatCard icon={CheckCircle2} label="Skills Mastered" value="14" note="3 in progress" iconBg="bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300" />
        <StatCard icon={Briefcase} label="Job Matches" value="28" note="5 new this week" iconBg="bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300" />
        <StatCard icon={TrendingUp} label="Applications" value={String(applications.length)} note="2 interviews active" iconBg="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" />
      </div>

      {/* Main charts row */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Readiness */}
        <Card className="xl:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle>Career Readiness</CardTitle>
            <CardDescription>Your overall job-readiness score</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative mx-auto h-52 w-52">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="72%" outerRadius="100%" data={radialData} startAngle={210} endAngle={-30}>
                  <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#eef2ff' }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-foreground">{readiness}%</span>
                <span className="mt-1 text-xs font-medium text-muted-foreground">On track</span>
              </div>
            </div>
            <div className="mt-2 space-y-3">
              {readinessBreakdown.map((r) => (
                <div key={r.name}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{r.name}</span>
                    <span className="font-semibold text-foreground">{r.score}%</span>
                  </div>
                  <Progress value={r.score} className="h-1.5" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly activity */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Time invested in your career growth this week</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />Hours</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyActivity} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e9eaf2" vertical={false} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#7a7f8f' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#7a7f8f' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e9eaf2', boxShadow: '0 8px 24px rgba(15,23,42,0.08)' }} />
                  <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 border-t border-border/70 pt-4">
              <div>
                <p className="text-xs text-muted-foreground">Total this week</p>
                <p className="mt-1 text-lg font-semibold text-foreground">17.5 hrs</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tasks completed</p>
                <p className="mt-1 text-lg font-semibold text-foreground">26 tasks</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Learning streak</p>
                <p className="mt-1 text-lg font-semibold text-foreground">4 days 🔥</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second row */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Skill gap chart */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Skill Gap Overview</CardTitle>
              <CardDescription>Where you stand vs. your target role requirements</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate('/app/assessment')}>
              View details <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={skillRadar} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e9eaf2" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#7a7f8f' }} />
                  <YAxis type="category" dataKey="skill" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#5b6070' }} width={90} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e9eaf2', boxShadow: '0 8px 24px rgba(15,23,42,0.08)' }} />
                  <Bar dataKey="current" name="You" fill="#6366f1" radius={[0, 6, 6, 0]} barSize={10} />
                  <Bar dataKey="target" name="Target" fill="#c7d2fe" radius={[0, 6, 6, 0]} barSize={10} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center gap-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />Your level</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-200" />Target</span>
            </div>
          </CardContent>
        </Card>

        {/* Application status */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Application Pipeline</CardTitle>
            <CardDescription>Where your applications stand</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={appStats} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={4} cornerRadius={6}>
                    {appStats.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e9eaf2' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2.5">
              {appStats.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </span>
                  <span className="font-semibold text-foreground">{s.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Third row */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Tasks */}
        <Card className="xl:col-span-1">
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Today's Plan</CardTitle>
              <CardDescription>Stay consistent, one task at a time</CardDescription>
            </div>
            <Badge variant="secondary">{completedTasks}/{tasks.length}</Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tasks.map((t) => (
                <label key={t.id} className="flex cursor-pointer items-start gap-3 rounded-xl p-2 -mx-2 transition hover:bg-muted/60">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggleTask(t.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                  />
                  <div className="min-w-0 flex-1">
                    <p className={cn('text-sm font-medium', t.done ? 'text-muted-foreground line-through' : 'text-foreground')}>{t.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{t.due}</span>
                      <span>·</span>
                      <span>{t.type}</span>
                    </div>
                  </div>
                  {t.priority === 'high' && !t.done && <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />}
                </label>
              ))}
            </div>
            <Button variant="outline" className="mt-4 w-full" onClick={() => navigate('/app/roadmap')}>
              View full roadmap
            </Button>
          </CardContent>
        </Card>

        {/* Top job matches */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Top Job Matches</CardTitle>
              <CardDescription>Roles picked for you based on your profile</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate('/app/jobs')}>
              See all <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topJobs.map((job) => (
                <div key={job.id} className="flex flex-col gap-4 rounded-2xl border border-border/80 p-4 transition hover:border-primary/20 hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                      {job.logo}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">{job.title}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{job.company} · {job.location}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {job.skills.slice(0, 3).map((s) => (
                          <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{job.match}%</p>
                      <p className="text-[11px] text-muted-foreground">match</p>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => navigate('/app/jobs')}>View</Button>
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

function StatCard({ icon: Icon, label, value, note, iconBg }: { icon: any; label: string; value: string; note: string; iconBg: string }) {
  return (
    <Card className="hover:shadow-card transition-shadow duration-300">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', iconBg)}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <p className="mt-4 text-sm font-medium text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{value}</p>
        <p className="mt-1.5 text-xs text-muted-foreground">{note}</p>
      </CardContent>
    </Card>
  )
}
