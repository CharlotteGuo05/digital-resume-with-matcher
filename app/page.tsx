import { HeroSection } from "@/components/hero-section"
import { ProjectsSection } from "@/components/projects-section"
import { ResumeMatcherSection } from "@/components/resume-matcher-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { Footer } from "@/components/footer"
import { Separator } from "@/components/ui/separator"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <div className="mx-auto max-w-5xl px-6">
        <Separator />
      </div>
      <ProjectsSection />
      <div className="mx-auto max-w-5xl px-6">
        <Separator />
      </div>
      <ResumeMatcherSection />
      <div className="mx-auto max-w-5xl px-6">
        <Separator />
      </div>
      <TechStackSection />
      <Footer />
    </main>
  )
}
