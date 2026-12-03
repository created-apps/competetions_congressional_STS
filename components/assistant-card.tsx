"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Brain,
  Code2,
  Compass,
  Film,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Rocket,
  Smartphone,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { Assistant } from "@/lib/types"

const THEMES: Record<string, { icon: typeof FlaskConical; className: string; tag: string }> = {
  "regeneron-sts": {
    icon: FlaskConical,
    className: "bg-science/12 text-science ring-1 ring-science/25",
    tag: "Science research",
  },
  "congressional-app-challenge": {
    icon: Code2,
    className: "bg-code/15 text-code ring-1 ring-code/30",
    tag: "App building",
  },
  technojudge: {
    icon: Smartphone,
    className: "bg-violet-500/12 text-violet-600 ring-1 ring-violet-500/25 dark:text-violet-400",
    tag: "Tech judging",
  },
  "ymmc-judge-2026": {
    icon: Film,
    className: "bg-sky-500/12 text-sky-600 ring-1 ring-sky-500/25 dark:text-sky-400",
    tag: "Multimedia judging",
  },
  "topss-judge-pro": {
    icon: Brain,
    className: "bg-fuchsia-500/12 text-fuchsia-600 ring-1 ring-fuchsia-500/25 dark:text-fuchsia-400",
    tag: "Psychology judging",
  },
  "blueocean-gpt": {
    icon: Compass,
    className: "bg-cyan-500/12 text-cyan-600 ring-1 ring-cyan-500/25 dark:text-cyan-400",
    tag: "Entrepreneurship",
  },
  "earthprize-gpt": {
    icon: Leaf,
    className: "bg-emerald-500/12 text-emerald-600 ring-1 ring-emerald-500/25 dark:text-emerald-400",
    tag: "Sustainability",
  },
  "conrad-gpt": {
    icon: Rocket,
    className: "bg-orange-500/12 text-orange-600 ring-1 ring-orange-500/25 dark:text-orange-400",
    tag: "Innovation",
  },
  "brown-gpt": {
    icon: GraduationCap,
    className: "bg-rose-500/12 text-rose-600 ring-1 ring-rose-500/25 dark:text-rose-400",
    tag: "Admissions",
  },
  "ashoka-gpt": {
    icon: HeartHandshake,
    className: "bg-teal-500/12 text-teal-600 ring-1 ring-teal-500/25 dark:text-teal-400",
    tag: "Social impact",
  },
}

export function AssistantCard({ assistant }: { assistant: Assistant }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const theme = THEMES[assistant.slug] ?? {
    icon: Sparkles,
    className: "bg-primary/12 text-primary ring-1 ring-primary/25",
    tag: "Assistant",
  }
  const Icon = theme.icon

  async function startChat() {
    if (loading) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assistantId: assistant.id }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? "Could not start a chat.")
      router.push(`/chat/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
      setLoading(false)
    }
  }

  return (
    <Card className="group relative flex flex-col overflow-hidden border-border/70 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader>
        <div className="flex items-center gap-4">
          <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl", theme.className)}>
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{theme.tag}</span>
            <CardTitle className="font-heading text-xl leading-tight text-balance">{assistant.name}</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <CardDescription className="text-pretty text-[0.95rem] leading-relaxed">
          {assistant.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-2">
        <Button onClick={startChat} disabled={loading} size="lg" className="w-full">
          {loading ? (
            <>
              <Spinner data-icon="inline-start" />
              Starting…
            </>
          ) : (
            <>
              Start chatting
              <ArrowRight data-icon="inline-end" className="transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Button>
        {error ? <p className="text-center text-sm text-destructive">{error}</p> : null}
      </CardFooter>
    </Card>
  )
}
