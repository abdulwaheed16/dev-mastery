"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, Clock, Trophy, Target, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

const quizzes = [
  {
    id: "module-1",
    title: "Module 1: React Fundamentals",
    description: "Test your understanding of React basics, JSX, and Virtual DOM",
    questions: 15,
    timeLimit: 20,
    difficulty: "Beginner",
    passingScore: 80,
    attempts: 0,
    bestScore: null,
    topics: ["React Basics", "JSX", "Virtual DOM", "Components"],
    status: "available",
  },
  {
    id: "module-2",
    title: "Module 2: Components & State",
    description: "Components, props, state management, and event handling",
    questions: 18,
    timeLimit: 25,
    difficulty: "Beginner",
    passingScore: 80,
    attempts: 0,
    bestScore: null,
    topics: ["Components", "Props", "State", "Events"],
    status: "locked",
  },
  {
    id: "module-3",
    title: "Module 3: React Hooks",
    description: "useState, useEffect, custom hooks, and Context API",
    questions: 20,
    timeLimit: 30,
    difficulty: "Intermediate",
    passingScore: 75,
    attempts: 0,
    bestScore: null,
    topics: ["useState", "useEffect", "Custom Hooks", "Context"],
    status: "locked",
  },
  {
    id: "advanced-concepts",
    title: "Advanced React Concepts",
    description: "Performance optimization, patterns, and best practices",
    questions: 25,
    timeLimit: 35,
    difficulty: "Advanced",
    passingScore: 70,
    attempts: 0,
    bestScore: null,
    topics: ["Performance", "Patterns", "Best Practices", "Testing"],
    status: "locked",
  },
  {
    id: "final-assessment",
    title: "Final Comprehensive Assessment",
    description: "Complete assessment covering all React concepts",
    questions: 50,
    timeLimit: 60,
    difficulty: "Mixed",
    passingScore: 75,
    attempts: 0,
    bestScore: null,
    topics: ["All Modules", "Real-world Scenarios", "Best Practices"],
    status: "locked",
  },
]

const difficultyColors = {
  Beginner: "bg-green-500/10 text-green-500 border-green-500/20",
  Intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  Advanced: "bg-red-500/10 text-red-500 border-red-500/20",
  Mixed: "bg-blue-500/10 text-blue-500 border-blue-500/20",
}

export default function QuizzesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">React Quizzes</h1>
          <p className="text-muted-foreground mb-6">
            Test your React knowledge with comprehensive quizzes designed to reinforce your learning
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">128</div>
                <div className="text-sm text-muted-foreground">Total Questions</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">5</div>
                <div className="text-sm text-muted-foreground">Available Quizzes</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">0</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">0%</div>
                <div className="text-sm text-muted-foreground">Average Score</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quizzes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <Card
              key={quiz.id}
              className={`border-border/50 hover:border-primary/50 transition-colors ${
                quiz.status === "locked" ? "opacity-60" : ""
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg">{quiz.title}</CardTitle>
                  <div className="flex flex-col items-end space-y-1">
                    <Badge className={difficultyColors[quiz.difficulty as keyof typeof difficultyColors]}>
                      {quiz.difficulty}
                    </Badge>
                    {quiz.status === "locked" && <Badge variant="outline">Locked</Badge>}
                  </div>
                </div>
                <CardDescription className="text-base">{quiz.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Topics */}
                  <div className="flex flex-wrap gap-2">
                    {quiz.topics.map((topic, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  {/* Quiz Info */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Brain className="h-4 w-4 text-muted-foreground" />
                      <span>{quiz.questions} questions</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{quiz.timeLimit} minutes</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-muted-foreground" />
                      <span>{quiz.passingScore}% to pass</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Trophy className="h-4 w-4 text-muted-foreground" />
                      <span>{quiz.attempts} attempts</span>
                    </div>
                  </div>

                  {/* Best Score */}
                  {quiz.bestScore && (
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Best Score</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-primary">{quiz.bestScore}%</span>
                          {quiz.bestScore >= quiz.passingScore ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-yellow-500" />
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Button */}
                  <Link href={`/study/quizzes/${quiz.id}`}>
                    <Button
                      className="w-full flex items-center space-x-2"
                      disabled={quiz.status === "locked"}
                      variant={quiz.status === "locked" ? "outline" : "default"}
                    >
                      <Brain className="h-4 w-4" />
                      <span>{quiz.attempts > 0 ? "Retake Quiz" : "Start Quiz"}</span>
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quiz Tips */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="h-5 w-5" />
              <span>Quiz Taking Tips</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Before You Start</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Review the relevant module content</li>
                  <li>• Practice with flashcards first</li>
                  <li>• Ensure you have a stable internet connection</li>
                  <li>• Find a quiet environment to focus</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">During the Quiz</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Read each question carefully</li>
                  <li>• Manage your time effectively</li>
                  <li>• Skip difficult questions and return later</li>
                  <li>• Review your answers before submitting</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
