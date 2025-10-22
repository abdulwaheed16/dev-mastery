"use client"

import { useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { User, Trophy, Clock, Target, Flame, BookOpen, Brain, TrendingUp, Award, Settings } from "lucide-react"
import { useProgressStore, initializeUserProgress } from "@/lib/progress-store"
import { format } from "date-fns"

export default function ProfilePage() {
  const { userProgress, setUserProgress, getTotalProgress, getAchievementProgress } = useProgressStore()

  useEffect(() => {
    // Initialize user progress if not exists (in real app, this would come from auth)
    if (!userProgress) {
      const defaultProgress = initializeUserProgress("user-1", "React Student", "student@example.com")
      setUserProgress(defaultProgress)
    }
  }, [userProgress, setUserProgress])

  if (!userProgress) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Loading profile...</div>
        </div>
      </div>
    )
  }

  const overallProgress = getTotalProgress()
  const achievementProgress = getAchievementProgress()
  const unlockedAchievements = userProgress.achievements.filter((a) => a.unlockedAt)
  const recentQuizzes = userProgress.quizResults.slice(-5).reverse()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center">
                <User className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{userProgress.username}</h1>
                <p className="text-muted-foreground">
                  Member since {format(new Date(userProgress.joinedAt), "MMMM yyyy")}
                </p>
              </div>
            </div>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary">{overallProgress}%</div>
                <div className="text-sm text-muted-foreground">Course Progress</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary">{userProgress.streakDays}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary">{Math.round(userProgress.totalStudyTime / 60)}h</div>
                <div className="text-sm text-muted-foreground">Study Time</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary">
                  {achievementProgress.unlocked}/{achievementProgress.total}
                </div>
                <div className="text-sm text-muted-foreground">Achievements</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Current Progress */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BookOpen className="h-5 w-5" />
                      <span>Current Progress</span>
                    </CardTitle>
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
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Current Module: Module {userProgress.currentModule}</span>
                          <span>In Progress</span>
                        </div>
                        <Progress value={25} />
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-primary">{userProgress.lessonsCompleted.length}</div>
                          <div className="text-sm text-muted-foreground">Lessons Completed</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-primary">{userProgress.quizResults.length}</div>
                          <div className="text-sm text-muted-foreground">Quizzes Taken</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="h-5 w-5" />
                      <span>Recent Activity</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentQuizzes.length > 0 ? (
                        recentQuizzes.map((quiz, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center space-x-3">
                              <Brain className="h-4 w-4 text-primary" />
                              <div>
                                <div className="font-medium">Quiz: {quiz.quizId}</div>
                                <div className="text-sm text-muted-foreground">
                                  {format(new Date(quiz.completedAt), "MMM d, yyyy")}
                                </div>
                              </div>
                            </div>
                            <Badge variant={quiz.score >= 80 ? "default" : "secondary"}>{quiz.score}%</Badge>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-muted-foreground py-4">No recent activity</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Study Streak */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Flame className="h-5 w-5" />
                      <span>Study Streak</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{userProgress.streakDays}</div>
                    <div className="text-sm text-muted-foreground mb-4">Days in a row</div>
                    <div className="text-xs text-muted-foreground">
                      Longest streak: {userProgress.longestStreak} days
                    </div>
                  </CardContent>
                </Card>

                {/* Daily Goal */}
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
                      <Button variant="outline" className="w-full bg-transparent">
                        Update Goal
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Achievements */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Trophy className="h-5 w-5" />
                      <span>Recent Achievements</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {unlockedAchievements.slice(0, 3).map((achievement) => (
                        <div key={achievement.id} className="flex items-center space-x-3 p-2 bg-muted rounded-lg">
                          <div className="text-lg">{achievement.icon}</div>
                          <div className="flex-1">
                            <div className="font-medium text-sm">{achievement.title}</div>
                            <div className="text-xs text-muted-foreground">{achievement.description}</div>
                          </div>
                        </div>
                      ))}
                      {unlockedAchievements.length === 0 && (
                        <div className="text-center text-muted-foreground py-4 text-sm">
                          Complete lessons to unlock achievements!
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Module Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Module Progress</CardTitle>
                  <CardDescription>Your progress through each course module</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { id: "module-1", title: "Foundation & Setup", lessons: 8 },
                      { id: "module-2", title: "Core Concepts", lessons: 12 },
                      { id: "module-3", title: "Advanced React", lessons: 15 },
                      { id: "module-4", title: "Real-World Apps", lessons: 18 },
                      { id: "module-5", title: "Modern React", lessons: 14 },
                      { id: "module-6", title: "Professional Dev", lessons: 10 },
                      { id: "module-7", title: "Interview Prep", lessons: 8 },
                    ].map((module, index) => {
                      const completed = userProgress.lessonsCompleted.filter((l) => l.moduleId === module.id).length
                      const progress = Math.round((completed / module.lessons) * 100)

                      return (
                        <div key={module.id} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>
                              Module {index + 1}: {module.title}
                            </span>
                            <span>
                              {completed}/{module.lessons}
                            </span>
                          </div>
                          <Progress value={progress} />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Quiz Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Quiz Performance</CardTitle>
                  <CardDescription>Your quiz scores and performance trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userProgress.quizResults.length > 0 ? (
                      userProgress.quizResults.map((quiz, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <div className="font-medium">{quiz.quizId}</div>
                            <div className="text-sm text-muted-foreground">
                              {quiz.correctAnswers}/{quiz.totalQuestions} correct
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant={quiz.score >= 80 ? "default" : "secondary"}>{quiz.score}%</Badge>
                            <div className="text-xs text-muted-foreground mt-1">
                              {format(new Date(quiz.completedAt), "MMM d")}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-muted-foreground py-8">
                        <Brain className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <div>No quizzes completed yet</div>
                        <div className="text-sm mt-1">Take your first quiz to see results here</div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userProgress.achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className={`border-border/50 ${achievement.unlockedAt ? "bg-primary/5 border-primary/20" : "opacity-60"}`}
                >
                  <CardHeader className="text-center">
                    <div className="text-4xl mb-2">{achievement.icon}</div>
                    <CardTitle className="text-lg">{achievement.title}</CardTitle>
                    <CardDescription>{achievement.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>
                          {achievement.progress}/{achievement.maxProgress}
                        </span>
                      </div>
                      <Progress value={(achievement.progress / achievement.maxProgress) * 100} />
                      {achievement.unlockedAt && (
                        <div className="text-center">
                          <Badge className="bg-primary/10 text-primary">
                            <Award className="h-3 w-3 mr-1" />
                            Unlocked {format(new Date(achievement.unlockedAt), "MMM d, yyyy")}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Study Time Analytics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Study Analytics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {Math.round(userProgress.totalStudyTime / 60)}h
                        </div>
                        <div className="text-sm text-muted-foreground">Total Study Time</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {userProgress.totalStudyTime > 0 ? Math.round(userProgress.totalStudyTime / 7) : 0}m
                        </div>
                        <div className="text-sm text-muted-foreground">Avg. Daily</div>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-semibold mb-2">Learning Patterns</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Preferred Study Time</span>
                          <span className="capitalize">{userProgress.preferredStudyTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Average Session</span>
                          <span>
                            {userProgress.lessonsCompleted.length > 0
                              ? Math.round(userProgress.totalStudyTime / userProgress.lessonsCompleted.length)
                              : 0}
                            m
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Study Consistency</span>
                          <span>{userProgress.streakDays > 7 ? "Excellent" : "Good"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Insights */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="h-5 w-5" />
                    <span>Performance Insights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {userProgress.quizResults.length > 0
                            ? Math.round(
                                userProgress.quizResults.reduce((acc, quiz) => acc + quiz.score, 0) /
                                  userProgress.quizResults.length,
                              )
                            : 0}
                          %
                        </div>
                        <div className="text-sm text-muted-foreground">Avg. Quiz Score</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {userProgress.flashcardProgress.reduce((acc, set) => acc + set.masteredCards, 0)}
                        </div>
                        <div className="text-sm text-muted-foreground">Cards Mastered</div>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-semibold mb-2">Strengths & Areas to Improve</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Strong in React fundamentals</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          <span>Practice more with hooks</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Consistent study habits</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
