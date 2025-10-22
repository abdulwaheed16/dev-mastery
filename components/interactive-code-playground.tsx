"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Play, Copy, RotateCcw, ExternalLink, Code, Eye, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

interface CodePlaygroundProps {
  title: string
  description: string
  initialCode: string
  solution?: string
  hints?: string[]
  difficulty?: "beginner" | "intermediate" | "advanced"
  tags?: string[]
  challenge?: string
}

export function InteractiveCodePlayground({
  title,
  description,
  initialCode,
  solution,
  hints = [],
  difficulty = "beginner",
  tags = [],
  challenge,
}: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState("")
  const [showSolution, setShowSolution] = useState(false)
  const [showHints, setShowHints] = useState(false)
  const [copied, setCopied] = useState(false)

  const difficultyColors = {
    beginner: "bg-green-500/10 text-green-500 border-green-500/20",
    intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    advanced: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  const runCode = () => {
    try {
      // Simple code execution simulation
      setOutput("Code executed successfully! Check the preview tab to see the result.")
    } catch (error) {
      setOutput(`Error: ${error}`)
    }
  }

  const resetCode = () => {
    setCode(initialCode)
    setOutput("")
    setShowSolution(false)
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const showSolutionCode = () => {
    if (solution) {
      setCode(solution)
      setShowSolution(true)
    }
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
            {challenge && (
              <div className="mt-3 p-3 bg-muted rounded-lg">
                <div className="flex items-start space-x-2">
                  <Lightbulb className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm mb-1">Challenge</div>
                    <div className="text-sm text-muted-foreground">{challenge}</div>
                  </div>
                </div>
              </div>
            )}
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
        <Tabs defaultValue="code" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="code" className="flex items-center space-x-2">
              <Code className="h-4 w-4" />
              <span>Code</span>
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center space-x-2">
              <Eye className="h-4 w-4" />
              <span>Preview</span>
            </TabsTrigger>
            <TabsTrigger value="hints" className="flex items-center space-x-2">
              <Lightbulb className="h-4 w-4" />
              <span>Hints</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="code" className="mt-4">
            <div className="space-y-4">
              <div className="relative">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-64 p-4 font-mono text-sm bg-card border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Write your React code here..."
                />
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

              {output && (
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-sm font-semibold mb-1">Output:</div>
                  <div className="text-sm text-muted-foreground font-mono">{output}</div>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Button onClick={runCode} className="flex items-center space-x-2">
                  <Play className="h-4 w-4" />
                  <span>Run Code</span>
                </Button>
                <Button variant="outline" onClick={resetCode}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                {solution && (
                  <Button variant="outline" onClick={showSolutionCode}>
                    <Code className="h-4 w-4 mr-2" />
                    Show Solution
                  </Button>
                )}
                <Button variant="outline" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open in CodeSandbox
                  </a>
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="mt-4">
            <div className="border border-border rounded-lg p-4 bg-background min-h-64">
              <div className="text-center text-muted-foreground py-8">
                <Eye className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <div>Live preview will appear here</div>
                <div className="text-sm mt-1">Click "Run Code" to see your component in action</div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="hints" className="mt-4">
            <div className="space-y-4">
              {hints.length > 0 ? (
                <div className="space-y-3">
                  {hints.map((hint, index) => (
                    <div key={index} className="p-3 bg-muted rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Lightbulb className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-sm mb-1">Hint {index + 1}</div>
                          <div className="text-sm text-muted-foreground">{hint}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <Lightbulb className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <div>No hints available for this exercise</div>
                  <div className="text-sm mt-1">Try solving it on your own first!</div>
                </div>
              )}

              {showSolution && solution && (
                <>
                  <Separator />
                  <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <Code className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-sm mb-1 text-green-500">Solution Revealed</div>
                        <div className="text-sm text-muted-foreground">
                          The solution has been loaded in the code editor. Study it to understand the approach.
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
