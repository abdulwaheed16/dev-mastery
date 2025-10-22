"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Clock, CheckCircle, Lock, Play, Users, Trophy, Code } from "lucide-react"
import Link from "next/link"

const modules = [
  {
    id: 1,
    title: "Foundation & Setup",
    description: "Learn React basics, JSX, and development environment setup",
    duration: "1-2 weeks",
    lessons: 8,
    projects: 2,
    progress: 0,
    status: "available",
    topics: ["What is React?", "JSX Fundamentals", "Virtual DOM", "Development Setup"],
  },
  {
    id: 2,
    title: "Core React Concepts",
    description: "Master components, state, props, and event handling",
    duration: "2-3 weeks",
    lessons: 12,
    projects: 3,
    progress: 0,
    status: "locked",
    topics: ["Components", "State Management", "Props", "Event Handling"],
  },
  {
    id: 3,
    title: "Advanced React Concepts",
    description: "Hooks, Context API, and performance optimization",
    duration: "3-4 weeks",
    lessons: 15,
    projects: 4,
    progress: 0,
    status: "locked",
    topics: ["React Hooks", "Context API", "Performance", "Custom Hooks"],
  },
  {
    id: 4,
    title: "Real-World Applications",
    description: "API integration, state management, and testing",
    duration: "4-5 weeks",
    lessons: 18,
    projects: 5,
    progress: 0,
    status: "locked",
    topics: ["API Integration", "Redux/Zustand", "Testing", "Forms"],
  },
  {
    id: 5,
    title: "Modern React & SSR",
    description: "Next.js, PWAs, and advanced patterns",
    duration: "3-4 weeks",
    lessons: 14,
    projects: 4,
    progress: 0,
    status: "locked",
    topics: ["Next.js", "SSR/SSG", "PWAs", "Advanced Patterns"],
  },
  {
    id: 6,
    title: "Professional Development",
    description: "Testing, deployment, and security best practices",
    duration: "2-3 weeks",
    lessons: 10,
    projects: 3,
    progress: 0,
    status: "locked",
    topics: ["Testing", "Deployment", "Security", "CI/CD"],
  },
  {
    id: 7,
    title: "Interview Preparation",
    description: "Technical interviews and portfolio development",
    duration: "2 weeks",
    lessons: 8,
    projects: 2,
    progress: 0,
    status: "locked",
    topics: ["Interview Questions", "Coding Challenges", "Portfolio", "Resume"],
  },
]

export default function CoursePage() {
  const overallProgress = 0
  const completedModules = modules.filter((m) => m.progress === 100).length

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">ReactJS Mastery Course</h1>
          <p className="text-muted-foreground mb-6">
            Complete comprehensive course from beginner to professional React developer
          </p>

          {/* Overall Progress */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Your Progress</CardTitle>
                  <CardDescription>
                    {completedModules} of {modules.length} modules completed
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {overallProgress}% Complete
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={overallProgress} className="mb-4" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {modules.reduce((acc, m) => acc + m.lessons, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Lessons</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {modules.reduce((acc, m) => acc + m.projects, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Code Examples</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">200+</div>
                  <div className="text-sm text-muted-foreground">Practice Questions</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modules Grid */}
        <div className="grid gap-6">
          {modules.map((module) => (
            <Card
              key={module.id}
              className={`border-border/50 transition-all hover:border-primary/50 ${
                module.status === "locked" ? "opacity-60" : ""
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full font-bold ${
                        module.status === "available"
                          ? "bg-primary text-primary-foreground"
                          : module.progress === 100
                            ? "bg-green-500 text-white"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {module.progress === 100 ? <CheckCircle className="h-6 w-6" /> : module.id}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <CardTitle className="text-xl">
                          Module {module.id}: {module.title}
                        </CardTitle>
                        {module.status === "locked" && <Lock className="h-4 w-4 text-muted-foreground" />}
                      </div>
                      <CardDescription className="text-base mb-3">{module.description}</CardDescription>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {module.topics.map((topic, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                        <span className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{module.duration}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <BookOpen className="h-4 w-4" />
                          <span>{module.lessons} lessons</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Code className="h-4 w-4" />
                          <span>{module.projects} projects</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <Badge
                      variant={
                        module.status === "available" ? "default" : module.progress === 100 ? "secondary" : "outline"
                      }
                    >
                      {module.status === "available" ? "Available" : module.progress === 100 ? "Completed" : "Locked"}
                    </Badge>
                    <Link href={`/course/module-${module.id}`}>
                      <Button
                        variant={module.status === "available" ? "default" : "outline"}
                        disabled={module.status === "locked"}
                        className="flex items-center space-x-2"
                      >
                        <Play className="h-4 w-4" />
                        <span>{module.progress > 0 ? "Continue" : "Start"}</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardHeader>
              {module.progress > 0 && (
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} />
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="border-border/50 hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Study Groups</span>
              </CardTitle>
              <CardDescription>Join study groups and learn with peers</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                Find Study Group
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-primary" />
                <span>Achievements</span>
              </CardTitle>
              <CardDescription>Track your learning milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/profile">
                <Button variant="outline" className="w-full bg-transparent">
                  View Achievements
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <span>Resources</span>
              </CardTitle>
              <CardDescription>Additional learning materials and references</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/study/cheat-sheets">
                <Button variant="outline" className="w-full bg-transparent">
                  Browse Resources
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
