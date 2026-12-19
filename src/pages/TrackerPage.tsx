import { useMemo, useState } from 'react'
import { Briefcase, Calendar, MapPin, MoreHorizontal, Plus, Search, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

type Status = 'saved' | 'applied' | 'interview' | 'offer' | 'rejected'

const columns: { key: Status; label: string; color: string; dot: string }[] = [
  { key: 'saved', label: 'Saved', color: 'bg-slate-50 dark:bg-white/5', dot: 'bg-slate-400' },
  { key: 'applied', label: 'Applied', color: 'bg-indigo-50/50 dark:bg-indigo-500/5', dot: 'bg-indigo-500' },
  { key: 'interview', label: 'Interview', color: 'bg-violet-50/50 dark:bg-violet-500/5', dot: 'bg-violet-500' },
  { key: 'offer', label: 'Offer', color: 'bg-emerald-50/50 dark:bg-emerald-500/5', dot: 'bg-emerald-500' },
  { key: 'rejected', label: 'Rejected', color: 'bg-rose-50/40 dark:bg-rose-500/5', dot: 'bg-rose-400' },
]

const statusLabel: Record<Status, string> = { saved: 'Saved', applied: 'Applied', interview: 'Interview', offer: 'Offer', rejected: 'Rejected' }

export function TrackerPage() {
  const { applications, setApplications } = useApp()
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'board' | 'list'>('board')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ company: '', role: '', location: '', status: 'saved' as Status })

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return applications.filter((a) => !q || a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q))
  }, [applications, query])

  const counts = useMemo(() => {
    const c: Record<Status, number> = { saved: 0, applied: 0, interview: 0, offer: 0, rejected: 0 }
    applications.forEach((a) => { c[a.status]++ })
    return c
  }, [applications])

  const move = (id: string, status: Status) => {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
  }

  const remove = (id: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== id))
  }

  const add = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.company || !form.role) return
    setApplications((prev) => [
      {
        id: `a${Date.now()}`,
        company: form.company,
        role: form.role,
        logo: form.company.trim()[0]?.toUpperCase() || 'C',
        appliedDate: new Date().toISOString().slice(0, 10),
        status: form.status,
        match: 70,
        location: form.location || 'Remote',
      },
      ...prev,
    ])
    setForm({ company: '', role: '', location: '', status: 'saved' })
    setShowAdd(false)
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {columns.map((c) => (
          <Card key={c.key}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">{c.label}</p>
                <p className="mt-1 text-2xl font-bold text-foreground">{counts[c.key]}</p>
              </div>
              <div className={cn('h-2.5 w-2.5 rounded-full', c.dot)} />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search applications..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-xl bg-muted p-1">
                <button onClick={() => setView('board')} className={cn('rounded-lg px-3 py-1.5 text-sm font-medium transition', view === 'board' ? 'bg-white shadow-sm text-foreground dark:bg-card' : 'text-muted-foreground')}>Board</button>
                <button onClick={() => setView('list')} className={cn('rounded-lg px-3 py-1.5 text-sm font-medium transition', view === 'list' ? 'bg-white shadow-sm text-foreground dark:bg-card' : 'text-muted-foreground')}>List</button>
              </div>
              <Button onClick={() => setShowAdd((s) => !s)}><Plus className="h-4 w-4" /> Add application</Button>
            </div>
          </div>

          {showAdd && (
            <form onSubmit={add} className="mt-4 grid gap-3 rounded-2xl border border-border bg-muted/30 p-4 sm:grid-cols-2 lg:grid-cols-5">
              <Input placeholder="Company *" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              <Input placeholder="Role *" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
              <Input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Status })} className="h-10 rounded-xl border border-input bg-white px-3 text-sm dark:bg-white/5">
                {columns.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
              </select>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">Save</Button>
                <Button type="button" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>

      {view === 'board' ? (
        <div className="grid gap-4 xl:grid-cols-5">
          {columns.map((col) => {
            const items = filtered.filter((a) => a.status === col.key)
            return (
              <div key={col.key} className={cn('rounded-2xl border border-border/70 p-3 min-h-[220px]', col.color)}>
                <div className="flex items-center justify-between px-1 py-2">
                  <div className="flex items-center gap-2">
                    <span className={cn('h-2 w-2 rounded-full', col.dot)} />
                    <h3 className="text-sm font-semibold text-foreground">{col.label}</h3>
                  </div>
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-muted-foreground shadow-sm dark:bg-white/10">{items.length}</span>
                </div>
                <div className="space-y-3">
                  {items.map((app) => (
                    <div key={app.id} className="rounded-2xl border border-border bg-white p-4 shadow-soft dark:bg-card">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{app.logo}</div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-foreground">{app.company}</p>
                            <p className="truncate text-xs text-muted-foreground">{app.role}</p>
                          </div>
                        </div>
                        <button onClick={() => remove(app.id)} className="text-muted-foreground hover:text-rose-500 p-1"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{app.location}</span>
                        <span>{app.match}% match</span>
                      </div>
                      <div className="mt-3">
                        <select
                          value={app.status}
                          onChange={(e) => move(app.id, e.target.value as Status)}
                          className="h-8 w-full rounded-lg border border-input bg-background px-2 text-xs"
                        >
                          {columns.map((c) => <option key={c.key} value={c.key}>Move to: {c.label}</option>)}
                        </select>
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <div className="rounded-xl border border-dashed border-border px-3 py-8 text-center text-xs text-muted-foreground">No applications</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>All applications</CardTitle>
            <CardDescription>A complete list of your job applications.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="py-3 pr-4 font-semibold">Company</th>
                    <th className="py-3 pr-4 font-semibold">Role</th>
                    <th className="py-3 pr-4 font-semibold">Location</th>
                    <th className="py-3 pr-4 font-semibold">Applied</th>
                    <th className="py-3 pr-4 font-semibold">Match</th>
                    <th className="py-3 pr-4 font-semibold">Status</th>
                    <th className="py-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((app) => (
                    <tr key={app.id} className="border-b border-border/60 last:border-0 hover:bg-muted/30">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{app.logo}</div>
                          <span className="font-medium text-foreground">{app.company}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground">{app.role}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{app.location}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{app.appliedDate}</td>
                      <td className="py-3 pr-4 font-semibold text-primary">{app.match}%</td>
                      <td className="py-3 pr-4">
                        <select value={app.status} onChange={(e) => move(app.id, e.target.value as Status)} className="h-8 rounded-lg border border-input bg-background px-2 text-xs">
                          {columns.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                        </select>
                      </td>
                      <td className="py-3">
                        <button onClick={() => remove(app.id)} className="rounded-lg p-2 text-muted-foreground hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">No applications found.</p>}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
