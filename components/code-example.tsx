"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Copy, Play, Code, Eye, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface CodeExampleProps {
  title: string
  description: string
  code: string
  preview?: React.ReactNode
  difficulty?: "beginner" | "intermediate" | "advanced"
  tags?: string[]
  sandboxUrl?: string
}

export function CodeExample({
  title,
  description,
  code,
  preview,
  difficulty = "beginner",
  tags = [],
  sandboxUrl,
}: CodeExampleProps) {
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState("code")

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const difficultyColors = {
    beginner: "bg-green-500/10 text-green-500 border-green-500/20",
    intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    advanced: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <CardTitle className="text-lg">{title}</CardTitle>
              <Badge className={cn("text-xs", difficultyColors[difficulty])}>{difficulty}</Badge>
            </div>
            <CardDescription className="text-base">{description}</CardDescription>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="code" className="flex items-center space-x-2">
              <Code className="h-4 w-4" />
              <span>Code</span>
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center space-x-2" disabled={!preview}>
              <Eye className="h-4 w-4" />
              <span>Preview</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="code" className="mt-4">
            <div className="relative">
              <div className="bg-card border border-border rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <pre className="text-foreground">
                  <code>{code}</code>
                </pre>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="absolute top-2 right-2 bg-transparent"
                onClick={copyToClipboard}
              >
                <Copy className="h-4 w-4" />
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="mt-4">
            {preview ? (
              <div className="border border-border rounded-lg p-4 bg-background">{preview}</div>
            ) : (
              <div className="text-center text-muted-foreground py-8">No preview available</div>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex items-center space-x-2 mt-4">
          <Button size="sm" variant="outline">
            <Play className="h-4 w-4 mr-2" />
            Run Example
          </Button>
          {sandboxUrl && (
            <Button size="sm" variant="outline" asChild>
              <a href={sandboxUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Open in CodeSandbox
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
