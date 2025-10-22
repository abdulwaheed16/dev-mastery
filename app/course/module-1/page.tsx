"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  Clock,
  CheckCircle,
  Play,
  Code,
  Brain,
  Trophy,
  ArrowRight,
  ArrowLeft,
  FileText,
  Video,
  Lightbulb,
} from "lucide-react"
import Link from "next/link"

const lessons = [
  {
    id: 1,
    title: "Introduction to ReactJS",
    description: "Understanding React's philosophy and core concepts",
    duration: "15 min",
    type: "video",
    completed: false,
    content: {
      overview: "Learn what React is, its history, and why it's popular",
      objectives: [
        "Understand what React is and its core philosophy",
        "Learn about the Virtual DOM and its benefits",
        "Compare React with other frameworks",
        "Recognize React's role in modern web development",
      ],
    },
  },
  {
    id: 2,
    title: "Development Environment Setup",
    description: "Setting up your React development environment",
    duration: "20 min",
    type: "hands-on",
    completed: false,
    content: {
      overview: "Set up a complete React development environment",
      objectives: [
        "Install Node.js and npm/yarn",
        "Set up VS Code with React extensions",
        "Create your first React app",
        "Understand the project structure",
      ],
    },
  },
  {
    id: 3,
    title: "JSX Fundamentals",
    description: "Master JSX syntax and rules",
    duration: "25 min",
    type: "interactive",
    completed: false,
    content: {
      overview: "Deep dive into JSX syntax and best practices",
      objectives: [
        "Learn JSX syntax rules and gotchas",
        "Understand JSX vs HTML differences",
        "Practice embedding expressions in JSX",
        "Work with JSX fragments",
      ],
    },
  },
  {
    id: 4,
    title: "Virtual DOM Deep Dive",
    description: "Understanding React's Virtual DOM mechanism",
    duration: "18 min",
    type: "theory",
    completed: false,
    content: {
      overview: "Explore how React's Virtual DOM works under the hood",
      objectives: [
        "Understand Virtual DOM reconciliation",
        "Learn about the diffing algorithm",
        "Recognize performance implications",
        "See JSX compilation process",
      ],
    },
  },
]

const codeExample = `// Your First React Component
import React from 'react';

function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function App() {
  return (
    <div>
      <Welcome name="World" />
      <Welcome name="React" />
    </div>
  );
}

export default App;`

const jsxExample = `// JSX Syntax Examples
const element = <h1>Hello, world!</h1>;

const name = 'Josh Perez';
const greeting = <h1>Hello, {name}</h1>;

const user = {
  firstName: 'Harper',
  lastName: 'Perez'
};

function formatName(user) {
  return user.firstName + ' ' + user.lastName;
}

const element2 = (
  <h1>
    Hello, {formatName(user)}!
  </h1>
);`

export default function Module1Page() {
  const completedLessons = lessons.filter((lesson) => lesson.completed).length
  const progress = (completedLessons / lessons.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Link href="/course" className="text-muted-foreground hover:text-foreground">
              Course
            </Link>
            <span className="text-muted-foreground">/</span>
            <span>Module 1</span>
          </div>
          <h1 className="text-3xl font-bold mb-4">Module 1: Foundation & Setup</h1>
          <p className="text-muted-foreground mb-6">
            Learn React basics, JSX fundamentals, and set up your development environment
          </p>

          {/* Progress Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Module Progress</CardTitle>
                  <CardDescription>
                    {completedLessons} of {lessons.length} lessons completed
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {Math.round(progress)}% Complete
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={progress} className="mb-4" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">{lessons.length}</div>
                  <div className="text-sm text-muted-foreground">Lessons</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">2</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">15</div>
                  <div className="text-sm text-muted-foreground">Quiz Questions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">1-2</div>
                  <div className="text-sm text-muted-foreground">Weeks</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="lessons" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="lessons">Lessons</TabsTrigger>
                <TabsTrigger value="examples">Code Examples</TabsTrigger>
                <TabsTrigger value="projects">Projects</TabsTrigger>
                <TabsTrigger value="quiz">Quiz</TabsTrigger>
              </TabsList>

              <TabsContent value="lessons" className="space-y-6">
                {lessons.map((lesson, index) => (
                  <Card key={lesson.id} className="border-border/50 hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full font-bold ${
                              lesson.completed ? "bg-green-500 text-white" : "bg-primary text-primary-foreground"
                            }`}
                          >
                            {lesson.completed ? <CheckCircle className="h-5 w-5" /> : lesson.id}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <CardTitle className="text-lg">{lesson.title}</CardTitle>
                              <Badge variant="outline" className="text-xs">
                                {lesson.type}
                              </Badge>
                            </div>
                            <CardDescription className="text-base mb-3">{lesson.description}</CardDescription>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>{lesson.duration}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                {lesson.type === "video" && <Video className="h-4 w-4" />}
                                {lesson.type === "hands-on" && <Code className="h-4 w-4" />}
                                {lesson.type === "interactive" && <Brain className="h-4 w-4" />}
                                {lesson.type === "theory" && <FileText className="h-4 w-4" />}
                                <span className="capitalize">{lesson.type}</span>
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant={lesson.completed ? "outline" : "default"}
                          className="flex items-center space-x-2"
                        >
                          <Play className="h-4 w-4" />
                          <span>{lesson.completed ? "Review" : "Start"}</span>
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-semibold mb-2">Overview</h4>
                          <p className="text-sm text-muted-foreground">{lesson.content.overview}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Learning Objectives</h4>
                          <ul className="space-y-1">
                            {lesson.content.objectives.map((objective, idx) => (
                              <li key={idx} className="text-sm text-muted-foreground flex items-start space-x-2">
                                <CheckCircle className="h-3 w-3 mt-1 text-primary flex-shrink-0" />
                                <span>{objective}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="examples" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Code className="h-5 w-5" />
                      <span>Your First React Component</span>
                    </CardTitle>
                    <CardDescription>Basic React component structure and JSX usage</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-card border border-border rounded-lg p-4 font-mono text-sm overflow-x-auto">
                      <pre className="text-foreground">
                        <code>{codeExample}</code>
                      </pre>
                    </div>
                    <div className="mt-4 flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        <Play className="h-4 w-4 mr-2" />
                        Run Example
                      </Button>
                      <Button size="sm" variant="outline">
                        <Code className="h-4 w-4 mr-2" />
                        View in CodeSandbox
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Code className="h-5 w-5" />
                      <span>JSX Syntax Examples</span>
                    </CardTitle>
                    <CardDescription>Common JSX patterns and expressions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-card border border-border rounded-lg p-4 font-mono text-sm overflow-x-auto">
                      <pre className="text-foreground">
                        <code>{jsxExample}</code>
                      </pre>
                    </div>
                    <div className="mt-4 flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        <Play className="h-4 w-4 mr-2" />
                        Run Example
                      </Button>
                      <Button size="sm" variant="outline">
                        <Code className="h-4 w-4 mr-2" />
                        View in CodeSandbox
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="projects" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Trophy className="h-5 w-5" />
                      <span>Project 1: Personal Portfolio Component</span>
                    </CardTitle>
                    <CardDescription>Build a simple personal portfolio component using JSX</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Requirements</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          <li>• Create a functional component that displays your name and bio</li>
                          <li>• Use JSX to structure the content</li>
                          <li>• Include props for customization</li>
                          <li>• Add basic styling with className</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Skills Practiced</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">JSX</Badge>
                          <Badge variant="outline">Components</Badge>
                          <Badge variant="outline">Props</Badge>
                          <Badge variant="outline">Styling</Badge>
                        </div>
                      </div>
                      <Button className="flex items-center space-x-2">
                        <Play className="h-4 w-4" />
                        <span>Start Project</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Trophy className="h-5 w-5" />
                      <span>Project 2: React Environment Setup</span>
                    </CardTitle>
                    <CardDescription>Set up a complete React development environment</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Requirements</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          <li>• Install Node.js and npm</li>
                          <li>• Set up VS Code with React extensions</li>
                          <li>• Create a new React app using Create React App</li>
                          <li>• Explore the project structure</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Skills Practiced</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">Environment Setup</Badge>
                          <Badge variant="outline">Node.js</Badge>
                          <Badge variant="outline">VS Code</Badge>
                          <Badge variant="outline">Project Structure</Badge>
                        </div>
                      </div>
                      <Button className="flex items-center space-x-2">
                        <Play className="h-4 w-4" />
                        <span>Start Project</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="quiz" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5" />
                      <span>Module 1 Quiz</span>
                    </CardTitle>
                    <CardDescription>Test your understanding of React fundamentals</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-primary">15</div>
                          <div className="text-sm text-muted-foreground">Questions</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-primary">20</div>
                          <div className="text-sm text-muted-foreground">Minutes</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-primary">80%</div>
                          <div className="text-sm text-muted-foreground">Pass Score</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-primary">3</div>
                          <div className="text-sm text-muted-foreground">Attempts</div>
                        </div>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold mb-2">Topics Covered</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">React Basics</Badge>
                          <Badge variant="outline">JSX Syntax</Badge>
                          <Badge variant="outline">Virtual DOM</Badge>
                          <Badge variant="outline">Components</Badge>
                          <Badge variant="outline">Development Setup</Badge>
                        </div>
                      </div>
                      <Link href="/study/quizzes/module-1">
                        <Button className="flex items-center space-x-2">
                          <Brain className="h-4 w-4" />
                          <span>Take Quiz</span>
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/study/flashcards/module-1">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Brain className="h-4 w-4 mr-2" />
                    Study Flashcards
                  </Button>
                </Link>
                <Link href="/practice/challenges/module-1">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Code className="h-4 w-4 mr-2" />
                    Practice Challenges
                  </Button>
                </Link>
                <Link href="/study/cheat-sheets">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Cheat Sheet
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Learning Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Lightbulb className="h-5 w-5" />
                  <span>Learning Tips</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Practice coding along with the examples</li>
                  <li>• Take notes on key concepts</li>
                  <li>• Complete all projects before moving on</li>
                  <li>• Use the quiz to test your understanding</li>
                  <li>• Don't hesitate to review lessons multiple times</li>
                </ul>
              </CardContent>
            </Card>

            {/* Navigation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Module Navigation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/course">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Course
                  </Button>
                </Link>
                <Link href="/course/module-2">
                  <Button className="w-full justify-start" disabled>
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Next: Module 2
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
