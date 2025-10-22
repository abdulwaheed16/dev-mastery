"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Code, Brain, Trophy, User, Menu, X, ChevronDown, Play } from "lucide-react"
import { cn } from "@/lib/utils"
import { AuthDialog } from "@/components/auth-dialog"
import { UserMenu } from "@/components/user-menu"
import { useAuthStore } from "@/lib/auth-store"
import { useProgressStore } from "@/lib/progress-store"

const navigationItems = [
  {
    title: "Courses",
    href: "/courses",
    icon: BookOpen,
    children: [
      { title: "React & Frontend", href: "/courses/react" },
      { title: "JavaScript", href: "/courses/javascript" },
      { title: "TypeScript", href: "/courses/typescript" },
      { title: "Node.js & Backend", href: "/courses/nodejs" },
      { title: "Python", href: "/courses/python" },
      { title: "Full Stack", href: "/courses/fullstack" },
    ],
  },
  {
    title: "Practice",
    href: "/practice",
    icon: Code,
    children: [
      { title: "Code Examples", href: "/practice/examples" },
      { title: "Challenges", href: "/practice/challenges" },
      { title: "Projects", href: "/practice/projects" },
    ],
  },
  {
    title: "Study Tools",
    href: "/study",
    icon: Brain,
    children: [
      { title: "Flashcards", href: "/study/flashcards" },
      { title: "Quizzes", href: "/study/quizzes" },
      { title: "Cheat Sheets", href: "/study/cheat-sheets" },
    ],
  },
  {
    title: "Assessments",
    href: "/assessments",
    icon: Trophy,
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
  },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const { isAuthenticated } = useAuthStore()
  const { getOverallProgress } = useProgressStore()
  const progress = getOverallProgress()

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Play className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">DevMastery</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div key={item.href} className="relative">
                {item.children ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Button
                      variant="ghost"
                      className={cn("flex items-center space-x-1", pathname.startsWith(item.href) && "bg-accent")}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                      <ChevronDown className="h-3 w-3" />
                    </Button>

                    {openDropdown === item.href && (
                      <div className="absolute top-full left-0 mt-1 w-56 rounded-md border border-border bg-popover p-1 shadow-lg">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              "block rounded-sm px-3 py-2 text-sm hover:bg-accent",
                              pathname === child.href && "bg-accent",
                            )}
                          >
                            {child.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href={item.href}>
                    <Button
                      variant="ghost"
                      className={cn("flex items-center space-x-1", pathname === item.href && "bg-accent")}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Button>
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Progress Badge */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated && (
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Progress: {progress.toFixed(0)}%
              </Badge>
            )}

            {isAuthenticated ? (
              <UserMenu />
            ) : (
              <AuthDialog>
                <Button size="sm">Get Started</Button>
              </AuthDialog>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border py-4">
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-2 rounded-lg px-3 py-2 text-sm hover:bg-accent",
                      pathname === item.href && "bg-accent",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                  {item.children && (
                    <div className="ml-6 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block rounded-sm px-3 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-foreground",
                            pathname === child.href && "bg-accent text-foreground",
                          )}
                          onClick={() => setIsOpen(false)}
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile Auth Section */}
              <div className="border-t border-border pt-4 mt-4">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="px-3 py-2">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        Progress: {progress.toFixed(0)}%
                      </Badge>
                    </div>
                    <UserMenu />
                  </div>
                ) : (
                  <AuthDialog>
                    <Button className="w-full">Get Started</Button>
                  </AuthDialog>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
