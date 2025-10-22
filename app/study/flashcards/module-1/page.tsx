"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle, X, Brain, Trophy } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const flashcards = [
  {
    id: 1,
    question: "What is React?",
    answer:
      "React is a JavaScript library for building user interfaces, particularly web applications. It was created by Facebook and focuses on creating reusable UI components and managing application state efficiently.",
    difficulty: "beginner",
    category: "Fundamentals",
  },
  {
    id: 2,
    question: "What is JSX?",
    answer:
      "JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript. It gets compiled to regular JavaScript function calls and objects.",
    difficulty: "beginner",
    category: "JSX",
  },
  {
    id: 3,
    question: "What is the Virtual DOM?",
    answer:
      "The Virtual DOM is a JavaScript representation of the actual DOM. React uses it to optimize updates by comparing the virtual DOM with the previous version and only updating the parts that changed.",
    difficulty: "beginner",
    category: "Virtual DOM",
  },
  {
    id: 4,
    question: "What are React components?",
    answer:
      "React components are reusable pieces of code that return JSX elements to be rendered to the screen. They can be functional components (functions) or class components (ES6 classes).",
    difficulty: "beginner",
    category: "Components",
  },
  {
    id: 5,
    question: "What is the difference between props and state?",
    answer:
      "Props are read-only data passed from parent to child components, while state is mutable data that belongs to a component and can change over time, triggering re-renders when updated.",
    difficulty: "beginner",
    category: "Props & State",
  },
  {
    id: 6,
    question: "What is the purpose of keys in React lists?",
    answer:
      "Keys help React identify which items have changed, been added, or removed in lists. They should be stable, predictable, and unique among siblings to optimize rendering performance.",
    difficulty: "intermediate",
    category: "Lists & Keys",
  },
  {
    id: 7,
    question: "What is React's reconciliation process?",
    answer:
      "Reconciliation is the process by which React updates the DOM. It compares the new virtual DOM tree with the previous one and calculates the minimum set of changes needed to update the real DOM.",
    difficulty: "intermediate",
    category: "Virtual DOM",
  },
  {
    id: 8,
    question: "What are React Fragments?",
    answer:
      "React Fragments let you group multiple elements without adding extra nodes to the DOM. You can use <React.Fragment> or the shorthand <> </> syntax.",
    difficulty: "beginner",
    category: "JSX",
  },
]

export default function Module1FlashcardsPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [masteredCards, setMasteredCards] = useState<number[]>([])
  const [difficultCards, setDifficultCards] = useState<number[]>([])
  const [sessionStats, setSessionStats] = useState({
    correct: 0,
    incorrect: 0,
    total: 0,
  })

  const currentCard = flashcards[currentIndex]
  const progress = ((currentIndex + 1) / flashcards.length) * 100

  const nextCard = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setIsFlipped(false)
    }
  }

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setIsFlipped(false)
    }
  }

  const markAsKnown = () => {
    setMasteredCards([...masteredCards, currentCard.id])
    setSessionStats((prev) => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }))
    nextCard()
  }

  const markAsUnknown = () => {
    setDifficultCards([...difficultCards, currentCard.id])
    setSessionStats((prev) => ({ ...prev, incorrect: prev.incorrect + 1, total: prev.total + 1 }))
    nextCard()
  }

  const resetSession = () => {
    setCurrentIndex(0)
    setIsFlipped(false)
    setMasteredCards([])
    setDifficultCards([])
    setSessionStats({ correct: 0, incorrect: 0, total: 0 })
  }

  const difficultyColors = {
    beginner: "bg-green-500/10 text-green-500 border-green-500/20",
    intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    advanced: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Link href="/study/flashcards" className="text-muted-foreground hover:text-foreground">
              Flashcards
            </Link>
            <span className="text-muted-foreground">/</span>
            <span>Module 1: React Fundamentals</span>
          </div>
          <h1 className="text-3xl font-bold mb-4">React Fundamentals Flashcards</h1>

          {/* Progress */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                Card {currentIndex + 1} of {flashcards.length}
              </span>
              <Badge className={difficultyColors[currentCard.difficulty as keyof typeof difficultyColors]}>
                {currentCard.difficulty}
              </Badge>
              <Badge variant="outline">{currentCard.category}</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={resetSession}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
          <Progress value={progress} className="mb-6" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Flashcard */}
            <div className="lg:col-span-3">
              <div className="relative h-96 mb-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    <Card
                      className="h-full cursor-pointer border-border/50 hover:border-primary/50 transition-colors"
                      onClick={() => setIsFlipped(!isFlipped)}
                    >
                      <CardContent className="h-full flex items-center justify-center p-8">
                        <div className="text-center">
                          <div className="mb-4">
                            <Badge variant="outline" className="mb-2">
                              {isFlipped ? "Answer" : "Question"}
                            </Badge>
                          </div>
                          <div className="text-lg leading-relaxed">
                            {isFlipped ? currentCard.answer : currentCard.question}
                          </div>
                          {!isFlipped && (
                            <div className="mt-6 text-sm text-muted-foreground">Click to reveal answer</div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <Button variant="outline" onClick={prevCard} disabled={currentIndex === 0}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                {isFlipped && (
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      onClick={markAsUnknown}
                      className="text-red-500 hover:text-red-600 bg-transparent"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Need Practice
                    </Button>
                    <Button onClick={markAsKnown} className="bg-green-500 hover:bg-green-600">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Got It!
                    </Button>
                  </div>
                )}

                <Button variant="outline" onClick={nextCard} disabled={currentIndex === flashcards.length - 1}>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Session Stats */}
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center space-y-4">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                      <Brain className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Session Stats</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-2xl font-bold text-green-500">{sessionStats.correct}</div>
                        <div className="text-muted-foreground">Correct</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-red-500">{sessionStats.incorrect}</div>
                        <div className="text-muted-foreground">Need Practice</div>
                      </div>
                    </div>
                    {sessionStats.total > 0 && (
                      <div className="pt-2 border-t">
                        <div className="text-lg font-bold text-primary">
                          {Math.round((sessionStats.correct / sessionStats.total) * 100)}%
                        </div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Progress Overview */}
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Trophy className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Progress</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Mastered</span>
                        <span>
                          {masteredCards.length}/{flashcards.length}
                        </span>
                      </div>
                      <Progress value={(masteredCards.length / flashcards.length) * 100} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Need Practice</span>
                        <span>{difficultCards.length}</span>
                      </div>
                      <Progress value={(difficultCards.length / flashcards.length) * 100} className="bg-red-100" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardContent className="pt-6 space-y-3">
                  <div className="font-semibold mb-3">Quick Actions</div>
                  <Button variant="outline" className="w-full justify-start bg-transparent" onClick={resetSession}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Restart Session
                  </Button>
                  <Link href="/study/quizzes/module-1">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Brain className="h-4 w-4 mr-2" />
                      Take Quiz
                    </Button>
                  </Link>
                  <Link href="/course/module-1">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Module
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
