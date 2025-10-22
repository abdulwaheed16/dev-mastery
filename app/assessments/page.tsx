"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Brain, Code, Users, Trophy, Clock, Target, CheckCircle, AlertCircle, Star } from "lucide-react"
import Link from "next/link"

const assessmentCategories = [
  {
    id: "technical-questions",
    title: "Technical Interview Questions",
    description: "Common React interview questions with detailed explanations",
    icon: Brain,
    count: 50,
    difficulty: "Mixed",
    estimatedTime: "2-3 hours",
    completed: 0,
    topics: ["Concepts", "Hooks", "Performance", "Best Practices"],
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  {
    id: "coding-challenges",
    title: "Coding Challenges",
    description: "Hands-on coding problems to test your React skills",
    icon: Code,
    count: 25,
    difficulty: "Progressive",
    estimatedTime: "3-4 hours",
    completed: 0,
    topics: ["Components", "State", "API Integration", "Testing"],
    color: "bg-green-500/10 text-green-500 border-green-500/20",
  },
  {
    id: "system-design",
    title: "System Design",
    description: "Design scalable React applications and architecture",
    icon: Target,
    count: 10,
    difficulty: "Advanced",
    estimatedTime: "2 hours",
    completed: 0,
    topics: ["Architecture", "Scalability", "Performance", "Patterns"],
    color: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  },
  {
    id: "mock-interviews",
    title: "Mock Interviews",
    description: "Practice with realistic interview scenarios",
    icon: Users,
    count: 8,
    difficulty: "Mixed",
    estimatedTime: "4 hours",
    completed: 0,
    topics: ["Behavioral", "Technical", "Problem Solving", "Communication"],
    color: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  },
]

const recentResults = [
  {
    type: "Technical Questions",
    score: 85,
    date: "2 days ago",
    status: "passed",
  },
  {
    type: "Coding Challenge",
    score: 92,
    date: "1 week ago",
    status: "passed",
  },
  {
    type: "Mock Interview",
    score: 78,
    date: "2 weeks ago",
    status: "needs-improvement",
  },
]

export default function AssessmentsPage() {
  const overallProgress = 15 // Calculate based on completed assessments

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Interview Preparation & Assessments</h1>
          <p className="text-muted-foreground mb-6">
            Comprehensive preparation for React developer interviews with questions, challenges, and mock interviews
          </p>

          {/* Progress Overview */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Your Interview Readiness</CardTitle>
                  <CardDescription>Track your preparation progress across all assessment types</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {overallProgress}% Ready
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={overallProgress} className="mb-4" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">93</div>
                  <div className="text-sm text-muted-foreground">Total Questions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">12</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">87%</div>
                  <div className="text-sm text-muted-foreground">Avg Score</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">8h</div>
                  <div className="text-sm text-muted-foreground">Study Time</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Assessment Categories */}
            <div className="space-y-6">
              {assessmentCategories.map((category) => (
                <Card key={category.id} className="border-border/50 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-lg bg-primary/10">
                          <category.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <CardTitle className="text-xl">{category.title}</CardTitle>
                            <Badge className={category.color}>{category.difficulty}</Badge>
                          </div>
                          <CardDescription className="text-base mb-3">{category.description}</CardDescription>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {category.topics.map((topic, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                            <span className="flex items-center space-x-1">
                              <Brain className="h-4 w-4" />
                              <span>{category.count} items</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{category.estimatedTime}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Trophy className="h-4 w-4" />
                              <span>
                                {category.completed}/{category.count} completed
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <Link href={`/assessments/${category.id}`}>
                        <Button className="flex items-center space-x-2">
                          <span>{category.completed > 0 ? "Continue" : "Start"}</span>
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  {category.completed > 0 && (
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>
                            {category.completed}/{category.count}
                          </span>
                        </div>
                        <Progress value={(category.completed / category.count) * 100} />
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Results */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentResults.map((result, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center space-x-3">
                        {result.status === "passed" ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-yellow-500" />
                        )}
                        <div>
                          <div className="font-medium text-sm">{result.type}</div>
                          <div className="text-xs text-muted-foreground">{result.date}</div>
                        </div>
                      </div>
                      <Badge variant={result.status === "passed" ? "default" : "secondary"}>{result.score}%</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Interview Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Interview Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <Star className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Practice explaining your thought process out loud</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Star className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Review React fundamentals before each session</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Star className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Ask clarifying questions about requirements</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Star className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Discuss trade-offs and alternative approaches</span>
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
                    Random Question
                  </Button>
                </Link>
                <Link href="/assessments/coding-challenges">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Code className="h-4 w-4 mr-2" />
                    Daily Challenge
                  </Button>
                </Link>
                <Link href="/study/cheat-sheets">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Target className="h-4 w-4 mr-2" />
                    Cheat Sheets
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
