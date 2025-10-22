"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Clock, CheckCircle, X, ArrowRight, ArrowLeft, Flag, Brain, Trophy, RotateCcw } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const questions = [
  {
    id: 1,
    question: "What is React?",
    options: [
      "A JavaScript framework for building mobile applications",
      "A JavaScript library for building user interfaces",
      "A CSS framework for styling web pages",
      "A database management system",
    ],
    correctAnswer: 1,
    explanation:
      "React is a JavaScript library, not a framework, specifically designed for building user interfaces, particularly for web applications.",
  },
  {
    id: 2,
    question: "What does JSX stand for?",
    options: ["JavaScript XML", "Java Syntax Extension", "JavaScript Extension", "Java XML"],
    correctAnswer: 0,
    explanation: "JSX stands for JavaScript XML, which allows you to write HTML-like syntax in JavaScript.",
  },
  {
    id: 3,
    question: "What is the Virtual DOM?",
    options: [
      "A copy of the real DOM stored in memory",
      "A JavaScript representation of the actual DOM",
      "A faster version of the regular DOM",
      "A tool for debugging React applications",
    ],
    correctAnswer: 1,
    explanation:
      "The Virtual DOM is a JavaScript representation of the actual DOM that React uses to optimize updates and improve performance.",
  },
  {
    id: 4,
    question: "Which of the following is a correct way to create a functional component?",
    options: [
      "function MyComponent() { return <div>Hello</div>; }",
      "const MyComponent = () => { return <div>Hello</div>; }",
      "Both A and B are correct",
      "class MyComponent extends React.Component { render() { return <div>Hello</div>; } }",
    ],
    correctAnswer: 2,
    explanation:
      "Both function declarations and arrow functions are valid ways to create functional components in React.",
  },
  {
    id: 5,
    question: "What is the purpose of keys in React lists?",
    options: [
      "To style list items",
      "To help React identify which items have changed",
      "To sort list items",
      "To add event listeners to list items",
    ],
    correctAnswer: 1,
    explanation:
      "Keys help React identify which items have changed, been added, or removed, which optimizes the rendering process.",
  },
]

export default function Module1QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({})
  const [timeLeft, setTimeLeft] = useState(20 * 60) // 20 minutes in seconds
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [flaggedQuestions, setFlaggedQuestions] = useState<number[]>([])

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const answeredQuestions = Object.keys(selectedAnswers).length
  const score = showResults
    ? Math.round(
        (Object.entries(selectedAnswers).filter(([questionId, answer]) => {
          const question = questions.find((q) => q.id === Number.parseInt(questionId))
          return question && question.correctAnswer === answer
        }).length /
          questions.length) *
          100,
      )
    : 0

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (quizStarted && !quizCompleted && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setQuizCompleted(true)
      setShowResults(true)
    }
    return () => clearInterval(interval)
  }, [quizStarted, quizCompleted, timeLeft])

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }))
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const toggleFlag = (questionId: number) => {
    setFlaggedQuestions((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId],
    )
  }

  const submitQuiz = () => {
    setQuizCompleted(true)
    setShowResults(true)
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setTimeLeft(20 * 60)
    setQuizStarted(false)
    setQuizCompleted(false)
    setShowResults(false)
    setFlaggedQuestions([])
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Module 1: React Fundamentals Quiz</CardTitle>
                <CardDescription>Test your understanding of React basics, JSX, and Virtual DOM</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">{questions.length}</div>
                    <div className="text-sm text-muted-foreground">Questions</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">20</div>
                    <div className="text-sm text-muted-foreground">Minutes</div>
                  </div>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-2">Instructions</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• You have 20 minutes to complete the quiz</li>
                    <li>• You can navigate between questions freely</li>
                    <li>• Flag questions you want to review later</li>
                    <li>• You need 80% to pass this quiz</li>
                    <li>• You can retake the quiz if needed</li>
                  </ul>
                </div>
                <Button className="w-full" onClick={() => setQuizStarted(true)}>
                  <Brain className="h-4 w-4 mr-2" />
                  Start Quiz
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Quiz Results</CardTitle>
                <CardDescription>Module 1: React Fundamentals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{score}%</div>
                  <div className="flex items-center justify-center space-x-2">
                    {score >= 80 ? (
                      <>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-green-500 font-semibold">Passed!</span>
                      </>
                    ) : (
                      <>
                        <X className="h-5 w-5 text-red-500" />
                        <span className="text-red-500 font-semibold">Not Passed</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-500">
                      {
                        Object.entries(selectedAnswers).filter(([questionId, answer]) => {
                          const question = questions.find((q) => q.id === Number.parseInt(questionId))
                          return question && question.correctAnswer === answer
                        }).length
                      }
                    </div>
                    <div className="text-sm text-muted-foreground">Correct</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-500">
                      {
                        Object.entries(selectedAnswers).filter(([questionId, answer]) => {
                          const question = questions.find((q) => q.id === Number.parseInt(questionId))
                          return question && question.correctAnswer !== answer
                        }).length
                      }
                    </div>
                    <div className="text-sm text-muted-foreground">Incorrect</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-muted-foreground">
                      {questions.length - Object.keys(selectedAnswers).length}
                    </div>
                    <div className="text-sm text-muted-foreground">Unanswered</div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Button className="w-full" onClick={restartQuiz}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Retake Quiz
                  </Button>
                  <Link href="/course/module-2">
                    <Button variant="outline" className="w-full bg-transparent" disabled={score < 80}>
                      <ArrowRight className="h-4 w-4 mr-2" />
                      Continue to Module 2
                    </Button>
                  </Link>
                  <Link href="/study/flashcards/module-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      <Brain className="h-4 w-4 mr-2" />
                      Review Flashcards
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold">Module 1 Quiz</h1>
              <p className="text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className={`font-mono ${timeLeft < 300 ? "text-red-500" : ""}`}>{formatTime(timeLeft)}</span>
              </div>
              <Badge variant="outline">
                {answeredQuestions}/{questions.length} answered
              </Badge>
            </div>
          </div>
          <Progress value={progress} />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Question */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg leading-relaxed">{currentQ.question}</CardTitle>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleFlag(currentQ.id)}
                          className={flaggedQuestions.includes(currentQ.id) ? "text-yellow-500" : ""}
                        >
                          <Flag className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <RadioGroup
                        value={selectedAnswers[currentQ.id]?.toString()}
                        onValueChange={(value) => handleAnswerSelect(currentQ.id, Number.parseInt(value))}
                      >
                        {currentQ.options.map((option, index) => (
                          <div key={index} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted">
                            <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                            <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                              {option}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <Button variant="outline" onClick={prevQuestion} disabled={currentQuestion === 0}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                <div className="flex items-center space-x-2">
                  {currentQuestion === questions.length - 1 ? (
                    <Button onClick={submitQuiz} className="bg-green-500 hover:bg-green-600">
                      <Trophy className="h-4 w-4 mr-2" />
                      Submit Quiz
                    </Button>
                  ) : (
                    <Button onClick={nextQuestion}>
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Question Navigator */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-2">
                    {questions.map((q, index) => (
                      <Button
                        key={q.id}
                        variant={currentQuestion === index ? "default" : "outline"}
                        size="sm"
                        className={`relative ${
                          selectedAnswers[q.id] !== undefined
                            ? "bg-green-500/10 border-green-500/50"
                            : flaggedQuestions.includes(q.id)
                              ? "bg-yellow-500/10 border-yellow-500/50"
                              : ""
                        }`}
                        onClick={() => setCurrentQuestion(index)}
                      >
                        {index + 1}
                        {flaggedQuestions.includes(q.id) && (
                          <Flag className="h-2 w-2 absolute -top-1 -right-1 text-yellow-500" />
                        )}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Progress Summary */}
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Answered</span>
                      <span className="font-semibold">
                        {answeredQuestions}/{questions.length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Flagged</span>
                      <span className="font-semibold">{flaggedQuestions.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Time Left</span>
                      <span className={`font-mono font-semibold ${timeLeft < 300 ? "text-red-500" : ""}`}>
                        {formatTime(timeLeft)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardContent className="pt-6 space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-transparent"
                    onClick={() => setCurrentQuestion(flaggedQuestions[0] || 0)}
                    disabled={flaggedQuestions.length === 0}
                  >
                    <Flag className="h-4 w-4 mr-2" />
                    Review Flagged
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent" onClick={submitQuiz}>
                    <Trophy className="h-4 w-4 mr-2" />
                    Submit Quiz
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
