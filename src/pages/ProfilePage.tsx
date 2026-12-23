import { useState } from 'react'
import { Bell, Camera, Globe, Lock, Mail, MapPin, Moon, Save, Shield, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { useApp } from '@/lib/app-context'
import { initials } from '@/lib/utils'

export function ProfilePage() {
  const { user, setUser, theme, toggleTheme } = useApp()
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    college: user.college,
    gradYear: user.gradYear,
    location: user.location,
    targetRole: user.targetRole,
    bio: user.bio,
  })
  const [saved, setSaved] = useState('')
  const [notifs, setNotifs] = useState({ jobs: true, roadmap: true, product: false, weekly: true })

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    setUser((u) => ({
      ...u,
      ...form,
      firstName: form.name.split(' ')[0] || u.firstName,
    }))
    setSaved('Profile updated successfully.')
    setTimeout(() => setSaved(''), 2500)
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="grid gap-6 xl:grid-cols-[340px_1fr]">
        {/* Left column */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarFallback className="text-2xl">{initials(form.name)}</AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary/90">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="mt-4 text-xl font-bold text-foreground">{form.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{form.email}</p>
                <div className="mt-3 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{form.targetRole}</div>
                <Separator className="my-5" />
                <div className="w-full space-y-3 text-left">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground"><MapPin className="h-4 w-4 shrink-0" /><span>{form.location}</span></div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground"><GraduationIcon className="h-4 w-4 shrink-0" /><span>{form.college} · {form.gradYear}</span></div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground"><Globe className="h-4 w-4 shrink-0" /><span>Open to opportunities</span></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Account summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Profile completeness', value: '85%' },
                { label: 'Assessment status', value: 'Completed' },
                { label: 'Plan', value: 'Free' },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{r.label}</span>
                  <span className="font-semibold text-foreground">{r.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal information</CardTitle>
              <CardDescription>Update your personal details and career preferences.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={save} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2"><User className="h-3.5 w-3.5 text-muted-foreground" /> Full name</Label>
                    <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-muted-foreground" /> Email</Label>
                    <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="college">College / University</Label>
                    <Input id="college" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gradYear">Graduation year</Label>
                    <Input id="gradYear" value={form.gradYear} onChange={(e) => setForm({ ...form, gradYear: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="targetRole">Target role</Label>
                    <select id="targetRole" value={form.targetRole} onChange={(e) => setForm({ ...form, targetRole: e.target.value })} className="flex h-10 w-full rounded-xl border border-input bg-white px-3.5 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-white/5">
                      {['Software Developer', 'Frontend Engineer', 'Backend Engineer', 'Data Analyst', 'Full Stack Developer', 'QA / Test Engineer'].map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea id="bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="min-h-[100px]" />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button type="submit"><Save className="h-4 w-4" /> Save changes</Button>
                  {saved && <span className="text-sm text-emerald-600">{saved}</span>}
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preferences</CardTitle>
              <CardDescription>Customize how CareerTech.AI works for you.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Moon className="h-4 w-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Dark mode</p>
                    <p className="text-xs text-muted-foreground">Switch between light and dark appearance.</p>
                  </div>
                </div>
                <Switch checked={theme === 'dark'} onCheckedChange={() => toggleTheme()} />
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Bell className="h-4 w-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Job match alerts</p>
                    <p className="text-xs text-muted-foreground">Get notified when new jobs match your profile.</p>
                  </div>
                </div>
                <Switch checked={notifs.jobs} onCheckedChange={(v) => setNotifs({ ...notifs, jobs: v })} />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Bell className="h-4 w-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Roadmap reminders</p>
                    <p className="text-xs text-muted-foreground">Gentle nudges to keep your learning streak alive.</p>
                  </div>
                </div>
                <Switch checked={notifs.roadmap} onCheckedChange={(v) => setNotifs({ ...notifs, roadmap: v })} />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Mail className="h-4 w-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Weekly progress report</p>
                    <p className="text-xs text-muted-foreground">A weekly summary of your career progress.</p>
                  </div>
                </div>
                <Switch checked={notifs.weekly} onCheckedChange={(v) => setNotifs({ ...notifs, weekly: v })} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <CardDescription>Manage your password and account security.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-border p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Lock className="h-4 w-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Password</p>
                    <p className="text-xs text-muted-foreground">Last changed 30 days ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Change password</Button>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-border p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Shield className="h-4 w-4" /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Two-factor authentication</p>
                    <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function GraduationIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 0 2.5 2 6 2s6-2 6-2v-5" />
    </svg>
  )
}
