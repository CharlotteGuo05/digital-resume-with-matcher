import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

interface MatchResult {
  score: number
  matched: string[]
  missing: string[]
  insights: string[]
  geminiAnalysis?: string
}

// Simple keyword matching fallback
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

// Enhanced Gemini-powered analysis
async function analyzeWithGemini(jd: string, resume: string): Promise<MatchResult> {
  try {
    // Get Gemini API key from environment variables
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY
    
    if (!apiKey) {
      console.log('⚠️ Gemini API key not found, using fallback analysis')
      return analyzeMatch(jd, resume)
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" })

    // Create a detailed prompt for Gemini following the specified format
    const prompt = `
Act as a Senior Technical Recruiter at a Tier-1 tech company. I will provide a Job Description. Your goal is to identify the 'Must-Have' technical skills and the 'Culture Fit' keywords.

JD Text: ${jd}

Format: List the top 5 technical skills and top 3 soft skills in a structured list.

Based on the skills extracted in the previous step, evaluate this Resume.

Resume Text: ${resume}

Please provide your evaluation in JSON format with these exact fields:
{
  "score": number,
  "matched": string[],
  "missing": string[],
  "insights": string[],
  "geminiAnalysis": string
}

Requirements:
- score: Overall compatibility percentage (0-100)
- matched: Array of skills that align between JD and resume
- missing: Array of essential JD requirements not found in resume
- insights: Array of 2-3 actionable recommendations for improvement
- geminiAnalysis: Detailed paragraph explaining the overall assessment
`

    console.log('🤖 Sending request to Gemini API...')
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    console.log('🤖 Gemini response received, parsing JSON...')
    
    // Extract JSON from the response (Gemini might include markdown or text)
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0])
      console.log('✅ Gemini analysis complete, score:', parsed.score)
      return parsed
    } else {
      throw new Error('Could not parse Gemini response')
    }

  } catch (error) {
    console.error('❌ Gemini API error:', error)
    console.log('🔄 Falling back to keyword analysis')
    return analyzeMatch(jd, resume)
  }
}

export async function POST(request: Request) {
  try {
    console.log('🚀 Resume Match API called')
    const { jobDescription, resumeText } = await request.json()

    console.log('📝 Received job description length:', jobDescription?.length || 0)
    console.log('📄 Received resume text length:', resumeText?.length || 0)

    // Validate input
    if (!jobDescription || !resumeText) {
      console.log('❌ Validation failed: missing required fields')
      return NextResponse.json(
        { error: 'Both jobDescription and resumeText are required' },
        { status: 400 }
      )
    }

    // Simulate processing delay (optional - can be removed for real-time processing)
    console.log('⏳ Processing match analysis...')
    await new Promise(resolve => setTimeout(resolve, 800))

    // Analyze the match using Gemini AI
    const result = await analyzeWithGemini(jobDescription, resumeText)
    console.log('✅ Analysis complete, score:', result.score)

    return NextResponse.json({
      success: true,
      data: result
    })

  } catch (error) {
    console.error('❌ Resume match API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Resume Match API - POST /api/resume-match to analyze job description vs resume'
  })
}
