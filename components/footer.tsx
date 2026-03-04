"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sun, Moon, Monitor } from "lucide-react"

export function Footer() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <footer className="px-6 pb-8 pt-4">
      <div className="mx-auto max-w-5xl">
        <Separator className="mb-8" />
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted-foreground font-mono">
            Built with AI-Native Workflow
          </p>

          {/* Theme toggle */}
          {mounted && (
            <div className="flex items-center gap-1 rounded-lg border border-border p-1">
              <Button
                variant={theme === "light" ? "secondary" : "ghost"}
                size="sm"
                className="h-7 w-7 p-0"
                onClick={() => setTheme("light")}
                aria-label="Light theme"
              >
                <Sun className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant={theme === "dark" ? "secondary" : "ghost"}
                size="sm"
                className="h-7 w-7 p-0"
                onClick={() => setTheme("dark")}
                aria-label="Dark theme"
              >
                <Moon className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant={theme === "system" ? "secondary" : "ghost"}
                size="sm"
                className="h-7 w-7 p-0"
                onClick={() => setTheme("system")}
                aria-label="System theme"
              >
                <Monitor className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}

          <p className="text-xs text-muted-foreground">
            {"© 2025 Charlotte Guo"}
          </p>
        </div>
      </div>
    </footer>
  )
}
