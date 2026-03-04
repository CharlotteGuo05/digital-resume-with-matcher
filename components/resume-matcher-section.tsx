"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Search,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Terminal,
  Loader2,
  Upload,
  User,
  FileText,
} from "lucide-react"

interface MatchResult {
  score: number
  matched: string[]
  missing: string[]
  insights: string[]
  geminiAnalysis?: string
}

function RadialGauge({ score }: { score: number }) {
  const radius = 40
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-28 w-28">
        <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-secondary"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="text-success animate-radial-fill"
            style={{
              ["--offset" as string]: offset,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold font-mono text-foreground">{score}%</span>
        </div>
      </div>
      <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
        Compatibility
      </span>
    </div>
  )
}

function analyzeMatch(jd: string, resume: string): MatchResult {
  const jdLower = jd.toLowerCase()
  const resumeLower = resume.toLowerCase()

  const keywords = [
    "python", "java", "c++", "javascript", "typescript", "sql", "r",
    "react", "vue", "flask", "pytorch", "tensorflow", "scikit-learn",
    "mongodb", "docker", "git", "linux", "aws", "kubernetes",
    "machine learning", "deep learning", "data analysis", "rest api",
    "agile", "ci/cd", "microservices", "html", "css", "node.js",
    "next.js", "tailwind", "postgresql", "redis", "graphql",
    "natural language processing", "computer vision", "llm",
    "data structures", "algorithms", "distributed systems",
  ]

  const jdKeywords = keywords.filter((k) => jdLower.includes(k))

  const matched: string[] = []
  const missing: string[] = []

  for (const keyword of jdKeywords) {
    if (resumeLower.includes(keyword)) {
      matched.push(keyword)
    } else {
      missing.push(keyword)
    }
  }

  const total = jdKeywords.length || 1
  const score = Math.round((matched.length / total) * 100)

  const insights: string[] = []

  if (missing.length > 0) {
    insights.push(
      `Add experience or projects demonstrating ${missing.slice(0, 3).join(", ")} to strengthen your application.`
    )
  }
  if (matched.length > 0) {
    insights.push(
      `Your resume already aligns well on ${matched.length} key technical skill${matched.length > 1 ? "s" : ""} -- make sure they're prominently featured.`
    )
  }
  insights.push(
    "Tailor your bullet points to mirror the exact language used in the job description for better ATS compatibility."
  )

  return { score, matched, missing, insights }
}

// Profile data extraction function
function extractProfileData() {
  // Extract skills from tech stack
  const skills = [
    "TypeScript", "Next.js", "Tailwind CSS", "React", "Node.js", "Python", 
    "JavaScript", "HTML", "CSS", "Git", "GitHub", "Vercel", "Figma"
  ]

  // Extract experience from projects
  const experience = [
    "Full-stack web development with modern frameworks",
    "UI/UX design and implementation",
    "Frontend development with React and TypeScript",
    "Backend API development",
    "Database design and management",
    "Project planning and execution"
  ]

  // Extract education and personal info
  const education = "Bachelor's degree in Computer Science or related field"
  const summary = "Creative and detail-oriented developer with experience in full-stack web development, UI/UX design, and project management. Skilled in modern technologies and frameworks."

  return {
    summary,
    skills,
    experience,
    education,
    fullText: `${summary}\n\nSkills: ${skills.join(", ")}\n\nExperience: ${experience.join(", ")}\n\nEducation: ${education}`
  }
}

export function ResumeMatcherSection() {
  const [jobDescription, setJobDescription] = useState("")
  const [resumeText, setResumeText] = useState("")
  const [useCharlotteProfile, setUseCharlotteProfile] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [resumeSource, setResumeSource] = useState<'manual' | 'pdf' | 'charlotte'>('manual')
  const [result, setResult] = useState<MatchResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [profileData, setProfileData] = useState<string>("")

  // Handle toggle change
  const handleToggleChange = useCallback((checked: boolean) => {
    setUseCharlotteProfile(checked)
    setResumeSource(checked ? 'charlotte' : 'manual')
    
    if (checked) {
      // Load Charlotte's profile data
      const profile = extractProfileData()
      setProfileData(profile.fullText)
      setResumeText(profile.fullText)
      setUploadedFile(null)
    } else {
      // Reset to manual input
      setResumeText("")
      setProfileData("")
    }
  }, [])

  // Handle file upload
  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      setResumeSource('pdf')
      setUseCharlotteProfile(false)
      
      // Simple file reading for text extraction
      const reader = new FileReader()
      reader.onload = (e) => {
        const text = e.target?.result as string
        setResumeText(text)
      }
      reader.readAsText(file)
    }
  }, [])

  const handleAnalyze = useCallback(async () => {
    if (!jobDescription.trim() || !resumeText.trim()) return
    setLoading(true)
    
    try {
      console.log('🔍 Making API request to /api/resume-match')
      const response = await fetch('/api/resume-match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Debug-Request': 'true', // Add this header to make it easier to spot
        },
        body: JSON.stringify({
          jobDescription,
          resumeText
        }),
      })

      console.log('📡 API response status:', response.status)
      const data = await response.json()
      console.log('📋 API response data:', data)
      
      if (data.success) {
        console.log('✅ API call successful - using server response')
        setResult(data.data)
      } else {
        console.error('❌ API error:', data.error)
        console.log('🔄 Falling back to client-side analysis')
        // Fallback to client-side analysis if API fails
        const analysis = analyzeMatch(jobDescription, resumeText)
        setResult(analysis)
      }
    } catch (error) {
      console.error('❌ Fetch error:', error)
      console.log('🔄 Falling back to client-side analysis')
      // Fallback to client-side analysis if fetch fails
      const analysis = analyzeMatch(jobDescription, resumeText)
      setResult(analysis)
    } finally {
      setLoading(false)
    }
  }, [jobDescription, resumeText])

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="flex flex-col items-center gap-2 pb-12 text-center">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Resume Matcher
            </h2>
            <Badge variant="outline" className="font-mono text-xs text-muted-foreground">
              v1.0
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Compare a job description against a resume to identify skill gaps and alignment.
          </p>
        </div>

        {/* Resume Input Options */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-mono">Target Job Description</CardTitle>
              <CardDescription className="text-xs">
                Paste the full job posting here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Paste job description..."
                className="min-h-[300px] font-mono text-xs resize-none"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-mono">Resume Input</CardTitle>
                  <CardDescription className="text-xs">
                    Choose how to provide your resume
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <Switch
                    checked={useCharlotteProfile}
                    onCheckedChange={handleToggleChange}
                    aria-label="Use Charlotte's Profile"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Charlotte's Profile Preview */}
              {useCharlotteProfile && (
                <div className="p-4 border border-primary/20 rounded-lg bg-primary/5">
                  <div className="flex items-center gap-2 mb-2">
                    <User className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Charlotte's Profile Active</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    Using your professional profile from this site
                  </p>
                  <div className="text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Skills:</span>
                      <span>13 technical skills</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Experience:</span>
                      <span>6 professional areas</span>
                    </div>
                  </div>
                </div>
              )}

              {/* PDF Upload Option */}
              {!useCharlotteProfile && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Upload className="h-4 w-4 text-muted-foreground" />
                    <Label htmlFor="resume-upload" className="text-sm font-medium cursor-pointer">
                      Upload PDF Resume
                    </Label>
                  </div>
                  <Input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.txt,.doc,.docx"
                    onChange={handleFileUpload}
                    className="text-xs"
                  />
                  {uploadedFile && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <FileText className="h-3 w-3" />
                      <span>Uploaded: {uploadedFile.name}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Manual Input */}
              {!useCharlotteProfile && (
                <div className="space-y-2">
                  <Label className="text-xs font-medium">Or paste resume text</Label>
                  <Textarea
                    placeholder="Paste resume text..."
                    className="min-h-[120px] font-mono text-xs resize-none"
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Compare button */}
        <div className="flex justify-center py-8">
          <Button
            size="lg"
            onClick={handleAnalyze}
            disabled={!jobDescription.trim() || !resumeText.trim() || loading}
            className="gap-2 font-mono animate-pulse-subtle disabled:animate-none"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                {"Compare & Analyze"}
              </>
            )}
          </Button>
        </div>

        {/* Results dashboard */}
        {result && (
          <div className="grid gap-6 md:grid-cols-3 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            {/* Score gauge */}
            <Card className="flex flex-col items-center justify-center py-8">
              <RadialGauge score={result.score} />
            </Card>

            {/* Semantic gap analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-mono">Semantic Gap Analysis</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {result.matched.length > 0 && (
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                      Matched Skills
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {result.matched.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 text-xs text-success"
                        >
                          <CheckCircle className="h-3 w-3" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {result.matched.length > 0 && result.missing.length > 0 && (
                  <Separator />
                )}

                {result.missing.length > 0 && (
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                      Missing Keywords
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {result.missing.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 text-xs text-warning"
                        >
                          <AlertCircle className="h-3 w-3" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {result.matched.length === 0 && result.missing.length === 0 && (
                  <p className="text-xs text-muted-foreground">
                    No recognized technical keywords detected. Try using a more detailed job description.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Actionable insights */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-mono flex items-center gap-2">
                  <Lightbulb className="h-4 w-4" />
                  Actionable Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-3">
                  {result.insights.map((insight, i) => (
                    <li key={i} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                      <span className="font-mono text-foreground shrink-0">{i + 1}.</span>
                      {insight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Gemini AI Analysis */}
            {result.geminiAnalysis && (
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-sm font-mono flex items-center gap-2">
                    <svg className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                    AI-Powered Analysis
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Detailed assessment from Gemini AI
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {result.geminiAnalysis}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
