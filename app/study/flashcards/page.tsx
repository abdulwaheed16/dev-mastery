"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Brain, Trophy, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

const flashcardSets = [
  {
    id: "module-1",
    title: "Module 1: React Fundamentals",
    description: "Core concepts, JSX, and Virtual DOM",
    cardCount: 25,
    difficulty: "Beginner",
    estimatedTime: "15 min",
    progress: 0,
    topics: ["React Basics", "JSX", "Virtual DOM", "Components"],
  },
  {
    id: "module-2",
    title: "Module 2: Components & State",
    description: "Components, props, state, and event handling",
    cardCount: 30,
    difficulty: "Beginner",
    estimatedTime: "20 min",
    progress: 0,
    topics: ["Components", "Props", "State", "Events"],
  },
  {
    id: "module-3",
    title: "Module 3: React Hooks",
    description: "useState, useEffect, and custom hooks",
    cardCount: 35,
    difficulty: "Intermediate",
    estimatedTime: "25 min",
    progress: 0,
    topics: ["useState", "useEffect", "Custom Hooks", "Context"],
  },
  {
    id: "advanced-patterns",
    title: "Advanced React Patterns",
    description: "HOCs, render props, and compound components",
    cardCount: 28,
    difficulty: "Advanced",
    estimatedTime: "30 min",
    progress: 0,
    topics: ["HOCs", "Render Props", "Compound Components", "Performance"],
  },
  {
    id: "interview-prep",
    title: "Interview Questions",
    description: "Common React interview questions and answers",
    cardCount: 50,
    difficulty: "Mixed",
    estimatedTime: "45 min",
    progress: 0,
    topics: ["Concepts", "Coding", "Best Practices", "Performance"],
  },
]

const difficultyColors = {
  Beginner: "bg-green-500/10 text-green-500 border-green-500/20",
  Intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  Advanced: "bg-red-500/10 text-red-500 border-red-500/20",
  Mixed: "bg-blue-500/10 text-blue-500 border-blue-500/20",
}

export default function FlashcardsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">React Flashcards</h1>
          <p className="text-muted-foreground mb-6">
            Master React concepts with interactive flashcards designed for effective learning and retention
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">168</div>
                <div className="text-sm text-muted-foreground">Total Cards</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">5</div>
                <div className="text-sm text-muted-foreground">Card Sets</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">0</div>
                <div className="text-sm text-muted-foreground">Mastered</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">0%</div>
                <div className="text-sm text-muted-foreground">Progress</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Flashcard Sets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flashcardSets.map((set) => (
            <Card key={set.id} className="border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg">{set.title}</CardTitle>
                  <Badge className={difficultyColors[set.difficulty as keyof typeof difficultyColors]}>
                    {set.difficulty}
                  </Badge>
                </div>
                <CardDescription className="text-base">{set.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Topics */}
                  <div className="flex flex-wrap gap-2">
                    {set.topics.map((topic, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{set.cardCount} cards</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{set.estimatedTime}</span>
                    </span>
                  </div>

                  {/* Progress */}
                  {set.progress > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{set.progress}%</span>
                      </div>
                      <Progress value={set.progress} />
                    </div>
                  )}

                  {/* Action Button */}
                  <Link href={`/study/flashcards/${set.id}`}>
                    <Button className="w-full flex items-center space-x-2">
                      <Brain className="h-4 w-4" />
                      <span>{set.progress > 0 ? "Continue" : "Start"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Study Tips */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="h-5 w-5" />
              <span>Flashcard Study Tips</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Effective Study Techniques</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Review cards daily for better retention</li>
                  <li>• Focus on cards you find challenging</li>
                  <li>• Use spaced repetition for long-term memory</li>
                  <li>• Practice active recall before flipping cards</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Study Schedule</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Start with beginner sets first</li>
                  <li>• Spend 15-20 minutes per session</li>
                  <li>• Review previous sets before new ones</li>
                  <li>• Take breaks between study sessions</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
