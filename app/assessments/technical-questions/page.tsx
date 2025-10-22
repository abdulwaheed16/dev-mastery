"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, ChevronRight, ChevronDown, Lightbulb, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const questionCategories = [
  {
    id: "fundamentals",
    title: "React Fundamentals",
    count: 15,
    difficulty: "Beginner",
    questions: [
      {
        id: 1,
        question: "What is React and what are its main features?",
        difficulty: "beginner",
        answer: `React is a JavaScript library for building user interfaces, particularly web applications. Its main features include:

**Key Features:**
1. **Component-Based Architecture**: Build encapsulated components that manage their own state
2. **Virtual DOM**: Efficient updates through a virtual representation of the DOM
3. **Declarative**: Describe what the UI should look like for any given state
4. **Learn Once, Write Anywhere**: Can be used for web, mobile (React Native), and desktop apps
5. **Unidirectional Data Flow**: Data flows down from parent to child components
6. **JSX**: JavaScript syntax extension that allows HTML-like syntax in JavaScript

**Benefits:**
- Reusable components
- Better performance through Virtual DOM
- Strong ecosystem and community
- Backed by Facebook/Meta
- Great developer tools`,
        tags: ["fundamentals", "concepts"],
        followUp: [
          "How does React's Virtual DOM work?",
          "What are the advantages of component-based architecture?",
          "Can you explain the difference between React and other frameworks like Angular or Vue?",
        ],
      },
      {
        id: 2,
        question: "What is JSX and why is it used in React?",
        difficulty: "beginner",
        answer: `JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript files.

**What JSX is:**
- A syntax extension that looks like HTML but is actually JavaScript
- Gets compiled to regular JavaScript function calls
- Makes React code more readable and intuitive

**Example:**
\`\`\`jsx
// JSX
const element = <h1>Hello, World!</h1>;

// Compiles to:
const element = React.createElement('h1', null, 'Hello, World!');
\`\`\`

**Why JSX is used:**
1. **Readability**: More intuitive than createElement calls
2. **Familiar Syntax**: HTML-like syntax is familiar to developers
3. **Type Safety**: Can catch errors at compile time
4. **Tooling Support**: Better IDE support and debugging

**JSX Rules:**
- Must return a single parent element (or Fragment)
- Use className instead of class
- Use camelCase for attributes
- Close all tags (including self-closing ones)`,
        tags: ["jsx", "syntax"],
        followUp: [
          "What are the differences between JSX and HTML?",
          "How does Babel transform JSX?",
          "What are React Fragments and when would you use them?",
        ],
      },
    ],
  },
  {
    id: "hooks",
    title: "React Hooks",
    count: 12,
    difficulty: "Intermediate",
    questions: [
      {
        id: 3,
        question: "Explain useState hook and provide examples of its usage.",
        difficulty: "intermediate",
        answer: `useState is a React Hook that allows you to add state to functional components.

**Syntax:**
\`\`\`jsx
const [state, setState] = useState(initialValue);
\`\`\`

**Basic Example:**
\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
\`\`\`

**Key Points:**
1. **State Initialization**: Can be a value or a function
2. **State Updates**: setState triggers re-render
3. **Functional Updates**: Use function for state based on previous state
4. **Multiple State Variables**: Can use multiple useState calls

**Advanced Examples:**
\`\`\`jsx
// Object state
const [user, setUser] = useState({ name: '', email: '' });

// Array state
const [items, setItems] = useState([]);

// Functional update
setCount(prevCount => prevCount + 1);

// Lazy initialization
const [state, setState] = useState(() => {
  return expensiveComputation();
});
\`\`\``,
        tags: ["hooks", "state"],
        followUp: [
          "What's the difference between useState and class component state?",
          "When should you use functional updates with useState?",
          "How do you handle complex state with useState?",
        ],
      },
    ],
  },
  {
    id: "performance",
    title: "Performance Optimization",
    count: 10,
    difficulty: "Advanced",
    questions: [],
  },
  {
    id: "patterns",
    title: "React Patterns",
    count: 8,
    difficulty: "Advanced",
    questions: [],
  },
  {
    id: "testing",
    title: "Testing React",
    count: 5,
    difficulty: "Intermediate",
    questions: [],
  },
]

export default function TechnicalQuestionsPage() {
  const [selectedCategory, setSelectedCategory] = useState(questionCategories[0])
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null)
  const [showAnswer, setShowAnswer] = useState<number | null>(null)

  const toggleQuestion = (questionId: number) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId)
    setShowAnswer(null)
  }

  const toggleAnswer = (questionId: number) => {
    setShowAnswer(showAnswer === questionId ? null : questionId)
  }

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
            <span>Technical Questions</span>
          </div>
          <h1 className="text-3xl font-bold mb-4">React Technical Interview Questions</h1>
          <p className="text-muted-foreground mb-6">
            Master the most common React interview questions with detailed explanations and follow-up questions
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Question Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {questionCategories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory.id === category.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedCategory(category)}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span>{category.title}</span>
                      <Badge variant="outline" className="text-xs">
                        {category.count}
                      </Badge>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Your Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">12</div>
                    <div className="text-sm text-muted-foreground">Questions Reviewed</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">85%</div>
                    <div className="text-sm text-muted-foreground">Confidence Level</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{selectedCategory.title}</CardTitle>
                    <CardDescription>
                      {selectedCategory.count} questions • {selectedCategory.difficulty} level
                    </CardDescription>
                  </div>
                  <Badge
                    className={
                      selectedCategory.difficulty === "Beginner"
                        ? "bg-green-500/10 text-green-500 border-green-500/20"
                        : selectedCategory.difficulty === "Intermediate"
                          ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                          : "bg-red-500/10 text-red-500 border-red-500/20"
                    }
                  >
                    {selectedCategory.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedCategory.questions.length > 0 ? (
                    selectedCategory.questions.map((question) => (
                      <Card key={question.id} className="border-border/50">
                        <CardHeader>
                          <div
                            className="flex items-start justify-between cursor-pointer"
                            onClick={() => toggleQuestion(question.id)}
                          >
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <CardTitle className="text-lg">{question.question}</CardTitle>
                                <Badge
                                  variant="outline"
                                  className={
                                    question.difficulty === "beginner"
                                      ? "text-green-500 border-green-500/50"
                                      : question.difficulty === "intermediate"
                                        ? "text-yellow-500 border-yellow-500/50"
                                        : "text-red-500 border-red-500/50"
                                  }
                                >
                                  {question.difficulty}
                                </Badge>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {question.tags.map((tag, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            {expandedQuestion === question.id ? (
                              <ChevronDown className="h-5 w-5 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="h-5 w-5 text-muted-foreground" />
                            )}
                          </div>
                        </CardHeader>

                        <AnimatePresence>
                          {expandedQuestion === question.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <CardContent>
                                <Tabs defaultValue="answer" className="w-full">
                                  <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="answer">Answer</TabsTrigger>
                                    <TabsTrigger value="followup">Follow-up</TabsTrigger>
                                  </TabsList>

                                  <TabsContent value="answer" className="mt-4">
                                    <div className="space-y-4">
                                      <Button
                                        variant="outline"
                                        onClick={() => toggleAnswer(question.id)}
                                        className="flex items-center space-x-2"
                                      >
                                        <Brain className="h-4 w-4" />
                                        <span>{showAnswer === question.id ? "Hide Answer" : "Show Answer"}</span>
                                      </Button>

                                      <AnimatePresence>
                                        {showAnswer === question.id && (
                                          <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="p-4 bg-muted rounded-lg"
                                          >
                                            <div className="prose prose-sm max-w-none dark:prose-invert">
                                              <div
                                                dangerouslySetInnerHTML={{
                                                  __html: question.answer.replace(/\n/g, "<br>"),
                                                }}
                                              />
                                            </div>
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </div>
                                  </TabsContent>

                                  <TabsContent value="followup" className="mt-4">
                                    <div className="space-y-3">
                                      <div className="flex items-center space-x-2 mb-3">
                                        <Lightbulb className="h-4 w-4 text-primary" />
                                        <span className="font-semibold">Follow-up Questions</span>
                                      </div>
                                      {question.followUp.map((followUp, index) => (
                                        <div key={index} className="p-3 bg-muted rounded-lg">
                                          <div className="text-sm">{followUp}</div>
                                        </div>
                                      ))}
                                    </div>
                                  </TabsContent>
                                </Tabs>
                              </CardContent>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Brain className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">Questions Coming Soon</h3>
                      <p className="text-muted-foreground mb-4">
                        We're preparing comprehensive questions for this category.
                      </p>
                      <Button variant="outline" asChild>
                        <Link href="/assessments">
                          <ArrowLeft className="h-4 w-4 mr-2" />
                          Back to Assessments
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
