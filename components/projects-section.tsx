import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Target, Wrench, TrendingUp, Briefcase, BarChart3 } from "lucide-react"

interface ProjectItem {
  title: string
  role: string
  company?: string
  period: string
  icon: React.ReactNode
  situation: string
  actions: string[]
  results: string[]
  tech: string[]
}

const projects: ProjectItem[] = [
  {
    title: "Booth Validation System",
    role: "Algorithm Engineer",
    company: "Richinfo Technology (Canton Fair)",
    period: "May 2025 - Aug 2025",
    icon: <Target className="h-5 w-5" />,
    situation:
      "The Canton Fair needed automated booth compliance review, replacing a fully manual process for 1,800+ exhibitor layouts.",
    actions: [
      "Built a Java-based rule engine evaluating 100+ safety and compliance rules against structured booth data",
      "Fine-tuned embedding models to convert unstructured booth diagrams into structured data for automated rule evaluation",
    ],
    results: [
      "Processed 1,800+ exhibitor layouts with largely reduced manual review time",
      "Reduced back-and-forth communication cycles by ~33%",
    ],
    tech: ["Java", "ML/Embeddings", "Rule Engine"],
  },
  {
    title: "AI Agent Platform",
    role: "Algorithm Engineer",
    company: "Richinfo Technology",
    period: "May 2025 - Aug 2025",
    icon: <Wrench className="h-5 w-5" />,
    situation:
      "Enterprise finance and legal clients needed LLM-powered workflow automation with a reliable document parsing layer.",
    actions: [
      "Developed a hybrid pipeline combining vision models with rule-based extraction for complex PDFs and images",
      "Built scalable data extraction APIs serving as the input layer for downstream AI agents",
    ],
    results: [
      "Achieved ~85% parsing accuracy on complex heterogeneous documents",
      "Processed hundreds of documents daily, reducing manual data entry time",
    ],
    tech: ["Python", "Vision Models", "REST APIs"],
  },
  {
    title: "TicketTracker",
    role: "Full-Stack Developer",
    period: "Nov 2024",
    icon: <BarChart3 className="h-5 w-5" />,
    situation:
      "Users needed a way to monitor event ticket prices and predict optimal purchase timing.",
    actions: [
      "Built a full-stack app with Vue 3, Flask, and MongoDB Atlas for real-time ticket tracking",
      "Developed a backend scraping service with REST API and a linear regression prediction model",
    ],
    results: [
      "Enabled real-time price monitoring with historical data storage",
      "Deployed price trend predictions via /prediction endpoint on interactive dashboard",
    ],
    tech: ["Vue 3", "Flask", "MongoDB", "scikit-learn"],
  },
  {
    title: "Mobile User Analytics",
    role: "Data Analyst",
    company: "China Mobile Communications Group",
    period: "May 2024 - Jun 2024",
    icon: <Briefcase className="h-5 w-5" />,
    situation:
      "The world's largest mobile carrier needed data-driven strategies for customized service packages across 50M+ users.",
    actions: [
      "Analyzed usage patterns segmented by spending and geography",
      "Built SQL pipelines and Java applications for user segmentation",
    ],
    results: [
      "Informed customized service packages and promotion strategies",
      "Enabled data-driven resource allocation and market optimization",
    ],
    tech: ["SQL", "Java", "Data Analysis"],
  },
]

export function ProjectsSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="flex flex-col items-center gap-2 pb-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Experience & Projects
          </h2>
          <p className="text-sm text-muted-foreground max-w-md">
            Engineering work structured by Situation, Action, and Result.
          </p>
        </div>

        {/* Project grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.title} className="group hover:border-muted-foreground/30 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-foreground">
                      {project.icon}
                    </div>
                    <div>
                      <CardTitle className="text-base">{project.title}</CardTitle>
                      <CardDescription className="text-xs">
                        {project.role}
                        {project.company && ` @ ${project.company}`}
                      </CardDescription>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                    {project.period}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-4">
                {/* S/T - Situation */}
                <div>
                  <div className="flex items-center gap-2 pb-1.5">
                    <span className="text-xs font-semibold font-mono text-muted-foreground uppercase tracking-widest">
                      S/T
                    </span>
                    <Separator className="flex-1" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.situation}
                  </p>
                </div>

                {/* A - Action */}
                <div>
                  <div className="flex items-center gap-2 pb-1.5">
                    <span className="text-xs font-semibold font-mono text-muted-foreground uppercase tracking-widest">
                      A
                    </span>
                    <Separator className="flex-1" />
                  </div>
                  <ul className="flex flex-col gap-1.5">
                    {project.actions.map((action, i) => (
                      <li key={i} className="text-sm text-foreground leading-relaxed flex gap-2">
                        <span className="text-muted-foreground select-none shrink-0">-</span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* R - Result */}
                <div>
                  <div className="flex items-center gap-2 pb-1.5">
                    <span className="text-xs font-semibold font-mono text-muted-foreground uppercase tracking-widest">
                      R
                    </span>
                    <Separator className="flex-1" />
                  </div>
                  <ul className="flex flex-col gap-1.5">
                    {project.results.map((result, i) => (
                      <li key={i} className="text-sm text-success leading-relaxed flex items-start gap-2">
                        <TrendingUp className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs font-mono">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
