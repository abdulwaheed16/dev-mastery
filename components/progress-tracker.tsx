"use client"

import { useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Trophy, Target, Flame, Clock, TrendingUp } from "lucide-react"
import { useProgressStore } from "@/lib/progress-store"

interface ProgressTrackerProps {
  moduleId?: string
  lessonId?: string
  showDetailed?: boolean
}

export function ProgressTracker({ moduleId, lessonId, showDetailed = false }: ProgressTrackerProps) {
  const { userProgress, getTotalProgress, getModuleProgress, updateDailyStreak } = useProgressStore()

  useEffect(() => {
    updateDailyStreak()
  }, [updateDailyStreak])

  if (!userProgress) return null

  const overallProgress = getTotalProgress()
  const moduleProgress = moduleId ? getModuleProgress(moduleId) : 0

  if (!showDetailed) {
    return (
      <Card className="border-border/50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Trophy className="h-4 w-4 text-primary" />
              <span className="font-semibold">Your Progress</span>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {overallProgress}%
            </Badge>
          </div>
          <Progress value={overallProgress} className="mb-4" />
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div>
              <div className="font-bold text-primary">{userProgress.lessonsCompleted.length}</div>
              <div className="text-muted-foreground">Lessons</div>
            </div>
            <div>
              <div className="font-bold text-primary">{userProgress.streakDays}</div>
              <div className="text-muted-foreground">Day Streak</div>
            </div>
            <div>
              <div className="font-bold text-primary">{Math.round(userProgress.totalStudyTime / 60)}h</div>
              <div className="text-muted-foreground">Study Time</div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Learning Progress</span>
          </CardTitle>
          <CardDescription>Track your journey through the React course</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Course Progress</span>
                <span>{overallProgress}%</span>
              </div>
              <Progress value={overallProgress} />
            </div>
            {moduleId && (
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Current Module Progress</span>
                  <span>{moduleProgress}%</span>
                </div>
                <Progress value={moduleProgress} />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Study Stats */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Flame className="h-5 w-5" />
              <span>Study Streak</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{userProgress.streakDays}</div>
              <div className="text-sm text-muted-foreground mb-4">Days in a row</div>
              <div className="text-xs text-muted-foreground">Best streak: {userProgress.longestStreak} days</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Daily Goal</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Today's Progress</span>
                <span>15/{userProgress.dailyGoal} min</span>
              </div>
              <Progress value={(15 / userProgress.dailyGoal) * 100} />
              <div className="text-xs text-muted-foreground text-center">Keep going! You're doing great.</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Study Statistics</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{userProgress.lessonsCompleted.length}</div>
              <div className="text-sm text-muted-foreground">Lessons Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{userProgress.quizResults.length}</div>
              <div className="text-sm text-muted-foreground">Quizzes Taken</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">
                {userProgress.flashcardProgress.reduce((acc, set) => acc + set.masteredCards, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Cards Mastered</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">
                {userProgress.achievements.filter((a) => a.unlockedAt).length}
              </div>
              <div className="text-sm text-muted-foreground">Achievements</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
