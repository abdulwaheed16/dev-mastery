"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, BookOpen, Code, Brain, Trophy, Users, Star, Play, Zap, Target, Award } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const features = [
  {
    icon: BookOpen,
    title: "Multiple Programming Paths",
    description: "Learn React, JavaScript, TypeScript, Node.js, Python, and more",
  },
  {
    icon: Code,
    title: "Hands-On Projects",
    description: "Build real-world applications with guided tutorials",
  },
  {
    icon: Brain,
    title: "Interactive Learning",
    description: "Flashcards, quizzes, and coding challenges",
  },
  {
    icon: Trophy,
    title: "Progress Tracking",
    description: "Monitor your learning journey and achievements",
  },
  {
    icon: Users,
    title: "Interview Preparation",
    description: "100+ questions and coding challenges",
  },
  {
    icon: Award,
    title: "Professional Certificate",
    description: "Earn certification upon course completion",
  },
]

const stats = [
  { label: "Students Enrolled", value: "50,000+" },
  { label: "Code Examples", value: "500+" },
  { label: "Practice Projects", value: "50+" },
  { label: "Success Rate", value: "95%" },
]

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Frontend Developer at Google",
    content:
      "This platform transformed my programming skills. The hands-on approach and real-world projects made all the difference.",
    rating: 5,
  },
  {
    name: "Mike Rodriguez",
    role: "Full Stack Developer",
    content: "Best learning platform I have used. The interview preparation section helped me land my dream job.",
    rating: 5,
  },
  {
    name: "Emily Johnson",
    role: "Software Engineer at Microsoft",
    content: "Comprehensive, well-structured, and practical. Highly recommend for anyone serious about programming.",
    rating: 5,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="container mx-auto px-4 py-24 relative">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
                Complete Programming Mastery Platform
              </Badge>
            </motion.div>

            <motion.h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance" variants={itemVariants}>
              Master Programming from <span className="text-primary">Beginner</span> to{" "}
              <span className="text-primary">Professional</span>
            </motion.h1>

            <motion.p
              className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto"
              variants={itemVariants}
            >
              Learn React, JavaScript, TypeScript, Node.js, Python, and more with our comprehensive courses featuring
              interactive lessons, hands-on projects, and real-world examples.
            </motion.p>

            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center mb-12" variants={itemVariants}>
              <Link href="/courses">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="flex items-center space-x-2">
                    <Play className="h-5 w-5" />
                    <span>Start Learning</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/courses">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="flex items-center space-x-2 bg-transparent">
                    <BookOpen className="h-5 w-5" />
                    <span>View All Courses</span>
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto"
              variants={containerVariants}
            >
              {stats.map((stat, index) => (
                <motion.div key={index} className="text-center" variants={itemVariants} whileHover={{ scale: 1.05 }}>
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 className="text-3xl font-bold mb-4" variants={itemVariants}>
              Everything You Need to Master Programming
            </motion.h2>
            <motion.p className="text-muted-foreground max-w-2xl mx-auto" variants={itemVariants}>
              Our comprehensive curriculum covers all aspects of modern programming with practical, hands-on learning
              experiences.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="border-border/50 hover:border-primary/50 transition-colors h-full">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <motion.div
                        className="p-2 rounded-lg bg-primary/10"
                        whileHover={{ rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <feature.icon className="h-6 w-6 text-primary" />
                      </motion.div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Programming Paths Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.h2 className="text-3xl font-bold mb-4" variants={itemVariants}>
                Choose Your Learning Path
              </motion.h2>
              <motion.p className="text-muted-foreground" variants={itemVariants}>
                Select from multiple programming languages and frameworks
              </motion.p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-2 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              {[
                {
                  title: "React & Frontend",
                  description: "Master React, JavaScript, TypeScript, and modern frontend development",
                  icon: "⚛️",
                  href: "/courses/react",
                  modules: 7,
                },
                {
                  title: "JavaScript Fundamentals",
                  description: "Learn JavaScript from basics to advanced concepts",
                  icon: "📜",
                  href: "/courses/javascript",
                  modules: 6,
                },
                {
                  title: "Node.js & Backend",
                  description: "Build scalable backend applications with Node.js",
                  icon: "🟢",
                  href: "/courses/nodejs",
                  modules: 6,
                },
                {
                  title: "Python Programming",
                  description: "Learn Python for web development and data science",
                  icon: "🐍",
                  href: "/courses/python",
                  modules: 7,
                },
                {
                  title: "TypeScript Mastery",
                  description: "Master TypeScript for type-safe development",
                  icon: "📘",
                  href: "/courses/typescript",
                  modules: 5,
                },
                {
                  title: "Full Stack Development",
                  description: "Become a full stack developer with complete training",
                  icon: "🚀",
                  href: "/courses/fullstack",
                  modules: 10,
                },
              ].map((path, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link href={path.href}>
                    <Card className="border-border/50 hover:border-primary/20 transition-all duration-200 cursor-pointer h-full">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <div className="text-4xl">{path.icon}</div>
                          <Badge variant="secondary">{path.modules} Modules</Badge>
                        </div>
                        <CardTitle className="text-lg">{path.title}</CardTitle>
                        <CardDescription>{path.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" className="w-full bg-transparent">
                          Start Learning
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 className="text-3xl font-bold mb-4" variants={itemVariants}>
              What Students Say
            </motion.h2>
            <motion.p className="text-muted-foreground" variants={itemVariants}>
              Join thousands of developers who have transformed their careers
            </motion.p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="border-border/50 hover:border-primary/20 transition-colors h-full">
                  <CardHeader>
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.1, duration: 0.2 }}
                        >
                          <Star className="h-4 w-4 fill-primary text-primary" />
                        </motion.div>
                      ))}
                    </div>
                    <CardDescription className="text-base">"{testimonial.content}"</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 className="text-3xl font-bold mb-4" variants={itemVariants}>
              Ready to Start Your Programming Journey?
            </motion.h2>
            <motion.p className="text-muted-foreground mb-8" variants={itemVariants}>
              Join thousands of developers who have mastered programming with our comprehensive courses.
            </motion.p>
            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center" variants={itemVariants}>
              <Link href="/courses">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="flex items-center space-x-2">
                    <Zap className="h-5 w-5" />
                    <span>Start Learning Now</span>
                  </Button>
                </motion.div>
              </Link>
              <Link href="/study/flashcards">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="flex items-center space-x-2 bg-transparent">
                    <Target className="h-5 w-5" />
                    <span>Try Free Flashcards</span>
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div className="flex items-center space-x-2 mb-4 md:mb-0" whileHover={{ scale: 1.05 }}>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Play className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">DevMastery</span>
            </motion.div>
            <div className="text-sm text-muted-foreground">© 2025 DevMastery. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
