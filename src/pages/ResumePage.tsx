import { useState } from 'react'
import { AlertCircle, CheckCircle2, FileText, Sparkles, Upload, Wand2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import { resumeAnalysis } from '@/lib/data'
import { cn } from '@/lib/utils'

export function ResumePage() {
  const [fileName, setFileName] = useState<string | null>('Ananya_Rao_Resume.pdf')
  const [analyzing, setAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(true)
  const [pasted, setPasted] = useState('')
  const [tab, setTab] = useState<'upload' | 'paste'>('upload')

  const runAnalysis = () => {
    setAnalyzing(true)
    setAnalyzed(false)
    setTimeout(() => { setAnalyzing(false); setAnalyzed(true) }, 1400)
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) { setFileName(f.name); setAnalyzed(false) }
  }

  const scoreColor = (score: number) => score >= 80 ? 'text-emerald-600' : score >= 60 ? 'text-amber-600' : 'text-rose-600'
  const barColor = (score: number) => score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-amber-400' : 'bg-rose-500'

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        {/* Upload / input */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Analyze your resume</CardTitle>
              <CardDescription>Upload your resume or paste the content to get AI-powered feedback.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 rounded-xl bg-muted p-1 mb-5">
                <button onClick={() => setTab('upload')} className={cn('flex-1 rounded-lg px-3 py-2 text-sm font-medium transition', tab === 'upload' ? 'bg-white shadow-sm text-foreground dark:bg-primary/15 dark:text-primary' : 'text-muted-foreground hover:text-foreground')}>Upload file</button>
                <button onClick={() => setTab('paste')} className={cn('flex-1 rounded-lg px-3 py-2 text-sm font-medium transition', tab === 'paste' ? 'bg-white shadow-sm text-foreground dark:bg-primary/15 dark:text-primary' : 'text-muted-foreground hover:text-foreground')}>Paste text</button>
              </div>

              {tab === 'upload' ? (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-muted/30 px-6 py-10 text-center transition hover:border-primary/40 hover:bg-primary/5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Upload className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-foreground">{fileName ? fileName : 'Click to upload your resume'}</p>
                  <p className="mt-1 text-xs text-muted-foreground">PDF or DOCX, up to 5MB</p>
                  <input type="file" accept=".pdf,.doc,.docx,.txt" className="hidden" onChange={handleFile} />
                </label>
              ) : (
                <div className="space-y-2">
                  <Textarea value={pasted} onChange={(e) => setPasted(e.target.value)} placeholder="Paste your resume content here..." className="min-h-[200px]" />
                  <p className="text-xs text-muted-foreground">Tip: paste plain text for a quick analysis.</p>
                </div>
              )}

              <Button className="mt-5 w-full" onClick={runAnalysis} disabled={analyzing || (tab === 'paste' && pasted.trim().length < 30)}>
                <Wand2 className="h-4 w-4" /> {analyzing ? 'Analyzing resume...' : analyzed ? 'Re-analyze resume' : 'Analyze resume'}
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-amber-400/5 border-primary/20 dark:from-primary/10 dark:to-amber-400/5 dark:border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Sparkles className="h-5 w-5" /></div>
                <div>
                  <p className="font-semibold text-foreground">Quick tips</p>
                  <p className="text-xs text-muted-foreground">Make your resume stand out</p>
                </div>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {[
                  'Tailor your summary to the role you want.',
                  'Quantify impact in projects (numbers, results).',
                  'Include keywords from the job description.',
                  'Keep it to one page and easy to scan.',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" /><span>{t}</span></li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between space-y-0">
              <div>
                <CardTitle>Resume score</CardTitle>
                <CardDescription>How your resume performs for Software Developer roles</CardDescription>
              </div>
              {analyzed && <Badge variant={resumeAnalysis.overallScore >= 75 ? 'success' : 'warning'}>{resumeAnalysis.overallScore >= 75 ? 'Good' : 'Needs work'}</Badge>}
            </CardHeader>
            <CardContent>
              {analyzing ? (
                <div className="py-12 text-center">
                  <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                  <p className="mt-4 text-sm font-medium text-foreground">Analyzing your resume...</p>
                  <p className="mt-1 text-xs text-muted-foreground">Checking structure, keywords, and impact.</p>
                </div>
              ) : analyzed ? (
                <>
                  <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
                    <div className="relative mx-auto h-36 w-36">
                      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="#263047" strokeWidth="12" />
                        <circle cx="60" cy="60" r="52" fill="none" stroke="#f47c5c" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(resumeAnalysis.overallScore / 100) * 327} 327`} />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-foreground">{resumeAnalysis.overallScore}</span>
                        <span className="text-xs text-muted-foreground">/ 100</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted-foreground">Overall score</span><span className="font-semibold text-foreground">{resumeAnalysis.overallScore}/100</span></div>
                        <Progress value={resumeAnalysis.overallScore} className="h-2" />
                      </div>
                      <div>
                        <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted-foreground">ATS compatibility</span><span className="font-semibold text-foreground">{resumeAnalysis.atsScore}/100</span></div>
                        <Progress value={resumeAnalysis.atsScore} className="h-2" indicatorClassName="bg-amber-400" />
                      </div>
                      <p className="text-sm text-muted-foreground">Your resume is in good shape. A few targeted improvements can make it much stronger for ATS and recruiters.</p>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    <p className="text-sm font-semibold text-foreground">Section-by-section feedback</p>
                    {resumeAnalysis.sections.map((s) => (
                      <div key={s.name} className="rounded-2xl border border-border p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className={cn('mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg', s.status === 'good' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300')}>
                              {s.status === 'good' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-semibold text-foreground">{s.name}</p>
                                <span className={cn('text-xs font-semibold', scoreColor(s.score))}>{s.score}%</span>
                              </div>
                              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.feedback}</p>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 pl-11">
                          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                            <div className={cn('h-full rounded-full', barColor(s.score))} style={{ width: `${s.score}%` }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="py-12 text-center text-sm text-muted-foreground">Upload or paste your resume, then click <span className="font-medium text-foreground">Analyze resume</span>.</div>
              )}
            </CardContent>
          </Card>

          {analyzed && !analyzing && (
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Keywords found</CardTitle>
                  <CardDescription>Keywords detected in your resume</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {resumeAnalysis.keywordsFound.map((k) => (
                      <span key={k} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" /> {k}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Suggested keywords</CardTitle>
                  <CardDescription>Consider adding these to improve ATS match</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {resumeAnalysis.keywordsMissing.map((k) => (
                      <span key={k} className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                        + {k}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
