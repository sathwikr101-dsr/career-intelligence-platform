import { useEffect, useRef, useState } from 'react'
import { Bot, Send, Sparkles, User, RotateCcw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

type Msg = { id: string; role: 'user' | 'assistant'; content: string; time: string }

const quickPrompts = [
  'How can I improve my resume?',
  'What should I learn next for SDE roles?',
  'How do I prepare for technical interviews?',
  'Which jobs fit my profile best?',
]

function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function generateReply(input: string, name: string, targetRole: string): string {
  const q = input.toLowerCase()
  if (q.includes('resume')) {
    return `Great question, ${name}. For a strong ${targetRole} resume:\n\n• Lead with a clear summary tailored to the role.\n• Quantify project impact (e.g., "Built a REST API serving 500+ records").\n• List skills that match job descriptions (DSA, SQL, REST APIs, Git).\n• Keep it one page and easy to scan.\n\nWant me to review a specific section of your resume?`
  }
  if (q.includes('learn') || q.includes('next') || q.includes('skill')) {
    return `Based on your profile, here’s what I’d focus on next for ${targetRole} roles:\n\n1. **DSA (High impact):** Arrays, trees, graphs, and patterns — this matters most for interviews.\n2. **SQL:** Practice joins, aggregations, and schema design.\n3. **One solid project:** Build and deploy something that shows backend + database skills.\n\nIf you follow this for the next 4–6 weeks, your readiness score can jump significantly.`
  }
  if (q.includes('interview')) {
    return `Here’s a simple interview prep plan:\n\n• **Technical (daily):** 2–3 DSA problems + review core CS (OOP, DBMS, OS basics).\n• **Projects:** Be ready to explain your decisions, trade-offs, and impact.\n• **Behavioral:** Prepare 4–5 STAR stories (challenge, teamwork, conflict, learning).\n• **Mock interviews:** Do at least 1–2 per week to build confidence.\n\nI can also suggest common ${targetRole} interview questions if you want.`
  }
  if (q.includes('job') || q.includes('match') || q.includes('role')) {
    return `From your current profile, you’re a strong match for:\n\n• **SDE-1 / Junior Software Developer** (high match) — aligns with your Python/Java and problem-solving.\n• **Frontend Engineer** — good fit if you keep building with React.\n• **Backend Intern/Junior** — strengthen SQL + APIs to unlock this.\n\nTip: Apply to roles where you meet ~70%+ of requirements. Tailor your resume for each application.`
  }
  if (q.includes('roadmap') || q.includes('plan')) {
    return `Your roadmap should stay focused and realistic:\n\n• **Weeks 1-2:** DSA fundamentals + daily practice\n• **Weeks 3-4:** SQL + a small database project\n• **Weeks 5-6:** Build/deploy a portfolio project\n• **Weeks 7-8:** Mock interviews + applications\n\nConsistency matters more than speed. Even 2 focused hours a day is enough.`
  }
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return `Hey ${name}! 👋 I’m your AI career coach. I can help with your roadmap, resume, interview prep, and job choices. What would you like to work on today?`
  }
  return `That’s a good question. Here’s my advice:\n\n• Be clear about your target role (${targetRole}) and the skills it needs.\n• Focus on the few gaps that will move your readiness score the most.\n• Build proof of skill through projects and consistent practice.\n\nIf you tell me more details, I can give you a more specific plan.`
}

export function ChatbotPage() {
  const { user } = useApp()
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'm1',
      role: 'assistant',
      content: `Hi ${user.firstName}! I’m your CareerPath AI coach. I can help you plan your learning, improve your resume, prepare for interviews, and find the right roles. What’s on your mind?`,
      time: now(),
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const send = (text?: string) => {
    const content = (text ?? input).trim()
    if (!content || typing) return
    const userMsg: Msg = { id: `u${Date.now()}`, role: 'user', content, time: now() }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const reply: Msg = {
        id: `a${Date.now()}`,
        role: 'assistant',
        content: generateReply(content, user.firstName, user.targetRole),
        time: now(),
      }
      setMessages((m) => [...m, reply])
      setTyping(false)
    }, 800)
  }

  const reset = () => {
    setMessages([{ id: 'm1', role: 'assistant', content: `Hi ${user.firstName}! I’m your CareerPath AI coach. How can I help you today?`, time: now() }])
    setInput('')
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <Card className="flex flex-col min-h-[72vh]">
          <CardHeader className="border-b border-border/70 flex-row items-center justify-between space-y-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-base">AI Career Coach</CardTitle>
                <CardDescription className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" />Online · ready to help</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={reset}><RotateCcw className="h-4 w-4" /> New chat</Button>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {messages.map((m) => (
              <div key={m.id} className={cn('flex gap-3', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                {m.role === 'assistant' && (
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Bot className="h-4 w-4" /></div>
                )}
                <div className={cn('max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3', m.role === 'user' ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-muted/70 text-foreground rounded-bl-md')}>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{m.content}</p>
                  <p className={cn('mt-1.5 text-[10px]', m.role === 'user' ? 'text-indigo-200' : 'text-muted-foreground')}>{m.time}</p>
                </div>
                {m.role === 'user' && (
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-300"><User className="h-4 w-4" /></div>
                )}
              </div>
            ))}
            {typing && (
              <div className="flex gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Bot className="h-4 w-4" /></div>
                <div className="rounded-2xl rounded-bl-md bg-muted/70 px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </CardContent>

          <div className="border-t border-border/70 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickPrompts.map((p) => (
                <button key={p} onClick={() => send(p)} className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/30 hover:text-primary transition dark:bg-white/5">
                  {p}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send() }} className="flex gap-2">
              <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your career, skills, resume, or interviews..." className="h-11" />
              <Button type="submit" className="h-11 px-5" disabled={!input.trim() || typing}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-[11px] text-muted-foreground">AI coach provides guidance based on your profile. For best results, be specific.</p>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">What I can help with</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { title: 'Career planning', desc: 'Get a clear path based on your goals.' },
                { title: 'Skill guidance', desc: 'Know what to learn next and why.' },
                { title: 'Resume feedback', desc: 'Improve clarity, impact, and keywords.' },
                { title: 'Interview prep', desc: 'Practice answers and build confidence.' },
              ].map((i) => (
                <div key={i.title} className="rounded-xl border border-border p-3">
                  <p className="text-sm font-semibold text-foreground">{i.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{i.desc}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-50 to-violet-50 border-indigo-100 dark:from-indigo-500/10 dark:to-violet-500/10 dark:border-indigo-500/10">
            <CardContent className="p-5">
              <p className="text-sm font-semibold text-foreground">Your context</p>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-3"><span className="text-muted-foreground">Target role</span><span className="font-medium text-foreground text-right">{user.targetRole}</span></div>
                <div className="flex justify-between gap-3"><span className="text-muted-foreground">Readiness</span><span className="font-medium text-foreground">72%</span></div>
                <div className="flex justify-between gap-3"><span className="text-muted-foreground">Top gap</span><span className="font-medium text-foreground">DSA</span></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
