import { Badge } from "@/components/ui/badge"

const techStack = [
  "Python",
  "Java",
  "C++",
  "SQL",
  "JavaScript",
  "Vue.js",
  "Flask",
  "PyTorch",
  "TensorFlow",
  "scikit-learn",
  "MongoDB",
  "Docker",
  "Git",
  "Linux",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Vercel",
  "R",
  "HTML/CSS",
]

// Define major technologies that should be displayed larger
const majorTech = new Set([
  "Python", "Java", "C++", "SQL", "JavaScript", "R"
])

function getTechSize(tech: string) {
  if (majorTech.has(tech)) {
    return "text-lg font-bold px-6 py-3"
  }
  return "text-sm font-medium px-4 py-2"
}

export function TechStackSection() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-2 pb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Tech Stack
          </h2>
          <p className="text-sm text-muted-foreground">
            Languages, frameworks, and tools I work with.
          </p>
        </div>

        {/* Grid layout for stationary tech stack */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {techStack.map((tech) => (
            <div
              key={tech}
              className="flex items-center justify-center"
            >
              <Badge
                variant="outline"
                className={`whitespace-nowrap font-mono border-2 transition-all duration-300 hover:border-primary hover:bg-primary/10 ${
                  majorTech.has(tech) 
                    ? "text-primary border-primary hover:text-primary" 
                    : "border-border hover:border-muted-foreground"
                } ${getTechSize(tech)}`}
              >
                {tech}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
