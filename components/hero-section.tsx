"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, Check, Github, Linkedin, Mail, MapPin, GraduationCap } from "lucide-react"

export function HeroSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("charlotte.guo@wustl.edu")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="flex flex-col items-center justify-center px-6 pt-32 pb-20">
      <div className="flex flex-col items-center gap-6 max-w-2xl text-center">
        {/* Status badge */}
        <Badge variant="outline" className="gap-1.5 px-3 py-1 text-xs font-mono text-muted-foreground border-border">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          Open to Opportunities
        </Badge>

        {/* Name */}
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
          I am Charlotte Guo.
        </h1>

        {/* Subtitle */}
        <p className="text-base text-muted-foreground leading-relaxed max-w-xl text-pretty">
          {"I'm a Computer Science student at Washington University in St. Louis interested in building reliable, data-driven systems that automate complex workflows."}
        </p>

        {/* Meta info */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <GraduationCap className="h-4 w-4" />
            WashU CS &middot; GPA 3.88
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            St. Louis, MO
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Button
            variant="default"
            size="sm"
            onClick={handleCopyEmail}
            className="gap-2 font-mono text-xs"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Email
              </>
            )}
          </Button>

          <Button variant="outline" size="sm" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>
          </Button>

          <Button variant="outline" size="sm" asChild>
            <a
              href="https://www.linkedin.com/in/charlotte-yanjun-guo-633969294"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </Button>

          <Button variant="outline" size="sm" asChild>
            <a
              href="mailto:charlotte.guo@wustl.edu"
              aria-label="Send Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
