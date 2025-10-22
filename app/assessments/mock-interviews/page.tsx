"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, Clock, Brain, Code, MessageSquare, Play, CheckCircle, Star } from "lucide-react"
import Link from "next/link"

const mockInterviews = [
  {
    id: 1,
    title: "Junior React Developer Interview",
    description: "Entry-level React position focusing on fundamentals and basic concepts",
    duration: "45 min",
    difficulty: "Beginner",
    type: "Technical + Behavioral",
    completed: false,
    score: null,
    sections: [
      { name: "Introduction", duration: "5 min", type: "behavioral" },
      { name: "React Fundamentals", duration: "15 min", type: "technical" },
      { name: "Coding Exercise", duration: "20 min", type: "coding" },
      { name: "Questions & Wrap-up", duration: "5 min", type: "behavioral" },
    ],
    topics: ["JSX", "Components", "Props", "State", "Events"],
    questions: 12,
  },
  {
    id: 2,
    title: "Mid-Level React Developer Interview",
    description: "Intermediate position covering hooks, state management, and best practices",
    duration: "60 min",
    difficulty: "Intermediate",
    type: "Technical + System Design",
    completed: false,
    score: null,
    sections: [
      { name: "Experience Discussion", duration: "10 min", type: "behavioral" },
      { name: "React Hooks Deep Dive", duration: "20 min", type: "technical" },
      { name: "State Management", duration: "15 min", type: "technical" },
      { name: "Coding Challenge", duration: "15 min", type: "coding" },
    ],
    topics: ["Hooks", "Context", "Performance", "Testing", "State Management"],
    questions: 18,
  },
  {
    id: 3,
    title: "Senior React Developer Interview",
    description: "Senior role focusing on architecture, performance, and leadership",
    duration: "90 min",
    difficulty: "Advanced",
    type: "System Design + Leadership",
    completed: false,
    score: null,
    sections: [
      { name: "Leadership & Experience", duration: "15 min", type: "behavioral" },
      { name: "System Architecture", duration: "30 min", type: "system-design" },
      { name: "Performance Optimization", duration: "20 min", type: "technical" },
      { name: "Complex Coding Problem", duration: "25 min", type: "coding" },
    ],
    topics: ["Architecture", "Performance", "Scalability", "Team Leadership", "Code Review"],
    questions: 25,
  },
  {
    id: 4,
    title: "React + TypeScript Specialist",
    description: "Specialized role focusing on TypeScript integration with React",
    duration: "75 min",
    difficulty: "Advanced",
    type: "Technical Specialist",
    completed: false,
    score: null,
    sections: [
      { name: "TypeScript Fundamentals", duration: "20 min", type: "technical" },
      { name: "React + TypeScript Patterns", duration: "25 min", type: "technical" },
      { name: "Advanced Types", duration: "20 min", type: "technical" },
      { name: "Practical Implementation", duration: "10 min", type: "coding" },
    ],
    topics: ["TypeScript", "Type Safety", "Generics", "Advanced Patterns", "Migration"],
    questions: 20,
  },
]

const difficultyColors = {
  Beginner: "bg-green-500/10 text-green-500 border-green-500/20",
  Intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  Advanced: "bg-red-500/10 text-red-500 border-red-500/20",
}

const sectionIcons = {
  behavioral: MessageSquare,
  technical: Brain,
  coding: Code,
  "system-design": Users,
}

export default function MockInterviewsPage() {
  const [selectedInterview, setSelectedInterview] = useState<number | null>(null)

  const completedInterviews = mockInterviews.filter((interview) => interview.completed).length
  const averageScore =
    mockInterviews.filter((interview) => interview.score).reduce((acc, interview) => acc + (interview.score || 0), 0) /
      completedInterviews || 0

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Link href="/assessments" className="text-muted-foreground hover:text-foreground">
              Assessments
            </Link>
            <span className="text-muted-foreground">/</span>
            <span>Mock Interviews</span>
          </div>
          <h1 className="text-3xl font-bold mb-4">Mock React Interviews</h1>
          <p className="text-muted-foreground mb-6">
            Practice with realistic interview scenarios designed to simulate actual React developer interviews
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary">{mockInterviews.length}</div>
                <div className="text-sm text-muted-foreground">Available Interviews</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary">{completedInterviews}</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary">{Math.round(averageScore)}%</div>
                <div className="text-sm text-muted-foreground">Average Score</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary">
                  {mockInterviews.reduce((acc, interview) => acc + Number.parseInt(interview.duration), 0)}h
                </div>
                <div className="text-sm text-muted-foreground">Total Practice Time</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {mockInterviews.map((interview) => (
                <Card
                  key={interview.id}
                  className="border-border/50 hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedInterview(selectedInterview === interview.id ? null : interview.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-xl">{interview.title}</CardTitle>
                          <Badge className={difficultyColors[interview.difficulty as keyof typeof difficultyColors]}>
                            {interview.difficulty}
                          </Badge>
                          {interview.completed && <CheckCircle className="h-5 w-5 text-green-500" />}
                        </div>
                        <CardDescription className="text-base mb-3">{interview.description}</CardDescription>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {interview.topics.map((topic, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                          <span className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{interview.duration}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Brain className="h-4 w-4" />
                            <span>{interview.questions} questions</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{interview.type}</span>
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        {interview.score && (
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="font-semibold">{interview.score}%</span>
                          </div>
                        )}
                        <Button className="flex items-center space-x-2">
                          <Play className="h-4 w-4" />
                          <span>{interview.completed ? "Retake" : "Start"}</span>
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  {selectedInterview === interview.id && (
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-3">Interview Structure</h4>
                          <div className="space-y-3">
                            {interview.sections.map((section, index) => {
                              const IconComponent = sectionIcons[section.type as keyof typeof sectionIcons]
                              return (
                                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                  <div className="flex items-center space-x-3">
                                    <IconComponent className="h-4 w-4 text-primary" />
                                    <div>
                                      <div className="font-medium">{section.name}</div>
                                      <div className="text-sm text-muted-foreground capitalize">{section.type}</div>
                                    </div>
                                  </div>
                                  <Badge variant="outline">{section.duration}</Badge>
                                </div>
                              )
                            })}
                          </div>
                        </div>

                        {interview.completed && interview.score && (
                          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">Previous Score</span>
                              <Badge className="bg-primary/10 text-primary">{interview.score}%</Badge>
                            </div>
                            <Progress value={interview.score} className="mb-2" />
                            <div className="text-sm text-muted-foreground">
                              {interview.score >= 80
                                ? "Excellent performance! You're ready for this level."
                                : interview.score >= 60
                                  ? "Good job! Review the feedback and try again."
                                  : "Keep practicing! Focus on the areas that need improvement."}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center space-x-3">
                          <Button className="flex items-center space-x-2">
                            <Play className="h-4 w-4" />
                            <span>Start Interview</span>
                          </Button>
                          <Button variant="outline">
                            <Brain className="h-4 w-4 mr-2" />
                            Preview Questions
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Interview Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Interview Success Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Think out loud during coding problems</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Ask clarifying questions before starting</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Discuss trade-offs and alternatives</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Practice explaining complex concepts simply</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Prepare questions about the role and company</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Preparation Checklist */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Before You Start</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span>Review React fundamentals</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span>Practice coding problems</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span>Prepare behavioral examples</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span>Set up quiet environment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span>Test your microphone and camera</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/assessments/technical-questions">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Brain className="h-4 w-4 mr-2" />
                    Review Questions
                  </Button>
                </Link>
                <Link href="/assessments/coding-challenges">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Code className="h-4 w-4 mr-2" />
                    Practice Coding
                  </Button>
                </Link>
                <Link href="/study/cheat-sheets">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Behavioral Guide
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
