import { useMemo, useState } from 'react'
import { Bookmark, Briefcase, Building2, Clock, MapPin, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { recommendedJobs } from '@/lib/data'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

type Job = (typeof recommendedJobs)[number]

export function JobsPage() {
  const { savedJobs, toggleSaveJob, applications, setApplications } = useApp()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const [mode, setMode] = useState('All')
  const [sort, setSort] = useState('match')
  const [selected, setSelected] = useState<Job | null>(recommendedJobs[0])
  const [appliedMsg, setAppliedMsg] = useState('')

  const filtered = useMemo(() => {
    let list = recommendedJobs.filter((j) => {
      const q = query.toLowerCase()
      const matchQ = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills.some((s) => s.toLowerCase().includes(q))
      const matchType = type === 'All' || j.type === type
      const matchMode = mode === 'All' || j.workMode === mode
      return matchQ && matchType && matchMode
    })
    if (sort === 'match') list = [...list].sort((a, b) => b.match - a.match)
    if (sort === 'recent') list = [...list] // already roughly recent
    return list
  }, [query, type, mode, sort])

  const hasApplied = (job: Job) => applications.some((a) => a.company === job.company && a.role.toLowerCase().includes(job.title.split(' ')[0].toLowerCase()))

  const applyToJob = (job: Job) => {
    if (hasApplied(job)) {
      setAppliedMsg(`You've already applied to ${job.company}.`)
      setTimeout(() => setAppliedMsg(''), 2500)
      return
    }
    setApplications((prev) => [
      {
        id: `a${Date.now()}`,
        company: job.company,
        role: job.title,
        logo: job.logo,
        appliedDate: new Date().toISOString().slice(0, 10),
        status: 'applied' as const,
        match: job.match,
        location: job.location.split(',')[0],
      },
      ...prev,
    ])
    setAppliedMsg(`Application saved for ${job.title} at ${job.company}!`)
    setTimeout(() => setAppliedMsg(''), 2500)
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Top banner */}
      <Card className="border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-indigo-500/10 dark:to-violet-500/10 dark:border-indigo-500/10">
        <CardContent className="p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Sparkles className="h-5 w-5" /></div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Matched to your profile</h2>
              <p className="mt-1 text-sm text-muted-foreground">We found <span className="font-semibold text-foreground">{recommendedJobs.length} roles</span> that fit your skills and goals. Apply to the ones that excite you.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Badge variant="success">{savedJobs.length} saved</Badge>
            <Badge variant="secondary">{applications.length} applications</Badge>
          </div>
        </CardContent>
      </Card>

      {appliedMsg && <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-300">{appliedMsg}</div>}

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by role, company, or skill..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
            </div>
            <div className="flex flex-wrap gap-3">
              <select value={type} onChange={(e) => setType(e.target.value)} className="h-10 rounded-xl border border-input bg-white px-3 text-sm dark:bg-white/5">
                <option value="All">All types</option>
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
              </select>
              <select value={mode} onChange={(e) => setMode(e.target.value)} className="h-10 rounded-xl border border-input bg-white px-3 text-sm dark:bg-white/5">
                <option value="All">Any mode</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-xl border border-input bg-white px-3 text-sm dark:bg-white/5">
                <option value="match">Best match</option>
                <option value="recent">Most recent</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        {/* Job list */}
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Showing <span className="font-medium text-foreground">{filtered.length}</span> jobs</p>
          {filtered.map((job) => {
            const saved = savedJobs.includes(job.id)
            const applied = hasApplied(job)
            const active = selected?.id === job.id
            return (
              <button
                key={job.id}
                onClick={() => setSelected(job)}
                className={cn(
                  'w-full rounded-2xl border bg-card p-5 text-left shadow-soft transition-all duration-200 hover:shadow-card hover:-translate-y-0.5',
                  active ? 'border-primary/30 ring-1 ring-primary/20' : 'border-border',
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-base font-bold text-primary">{job.logo}</div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-foreground">{job.title}</h3>
                        {applied && <Badge variant="success">Applied</Badge>}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{job.company} · {job.location}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" />{job.type}</span>
                        <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{job.workMode}</span>
                        <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{job.posted}</span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {job.skills.map((s) => (
                          <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <span
                      onClick={(e) => { e.stopPropagation(); toggleSaveJob(job.id) }}
                      className={cn('inline-flex h-9 w-9 items-center justify-center rounded-lg border transition', saved ? 'border-primary/20 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:bg-muted')}
                    >
                      <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} />
                    </span>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{job.match}%</p>
                      <p className="text-[11px] text-muted-foreground">match</p>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
          {filtered.length === 0 && (
            <Card><CardContent className="p-10 text-center"><p className="font-medium text-foreground">No jobs match your filters</p><p className="mt-1 text-sm text-muted-foreground">Try broadening your search.</p></CardContent></Card>
          )}
        </div>

        {/* Detail panel */}
        <div className="xl:sticky xl:top-24 h-fit">
          {selected ? (
            <Card className="overflow-hidden">
              <CardHeader className="border-b border-border/70 bg-muted/20">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-base font-bold text-primary">{selected.logo}</div>
                    <div>
                      <CardTitle className="text-lg leading-snug">{selected.title}</CardTitle>
                      <CardDescription className="mt-1">{selected.company} · {selected.location}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default">{selected.match}% match</Badge>
                  <Badge variant="secondary">{selected.type}</Badge>
                  <Badge variant="outline">{selected.workMode}</Badge>
                  <Badge variant="outline">{selected.experience}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 rounded-2xl bg-muted/40 p-4">
                  <div><p className="text-xs text-muted-foreground">Salary</p><p className="mt-1 text-sm font-semibold text-foreground">{selected.salary}</p></div>
                  <div><p className="text-xs text-muted-foreground">Posted</p><p className="mt-1 text-sm font-semibold text-foreground">{selected.posted}</p></div>
                  <div><p className="text-xs text-muted-foreground">Location</p><p className="mt-1 text-sm font-semibold text-foreground">{selected.location}</p></div>
                  <div><p className="text-xs text-muted-foreground">Work mode</p><p className="mt-1 text-sm font-semibold text-foreground">{selected.workMode}</p></div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">About the role</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{selected.description}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">Skills you'll use</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.skills.map((s) => (
                      <span key={s} className="rounded-lg border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">{s}</span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-muted/30 p-4">
                  <p className="text-sm font-semibold text-foreground">Why this is a good match</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Your profile aligns well with the core skills for this role. Strengthening <span className="font-medium text-foreground">DSA</span> and <span className="font-medium text-foreground">SQL</span> will boost your chances even further.</p>
                </div>

                <div className="flex gap-3 pt-1">
                  <Button className="flex-1" onClick={() => applyToJob(selected)} disabled={hasApplied(selected)}>
                    {hasApplied(selected) ? 'Applied' : 'Apply now'}
                  </Button>
                  <Button variant="outline" onClick={() => toggleSaveJob(selected.id)}>
                    <Bookmark className={cn('h-4 w-4', savedJobs.includes(selected.id) && 'fill-current')} />
                    {savedJobs.includes(selected.id) ? 'Saved' : 'Save'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card><CardContent className="p-10 text-center text-sm text-muted-foreground">Select a job to see details.</CardContent></Card>
          )}
        </div>
      </div>
    </div>
  )
}
