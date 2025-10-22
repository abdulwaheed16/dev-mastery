"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface LessonProgress {
  lessonId: string
  moduleId: string
  completed: boolean
  completedAt?: Date
  timeSpent: number // in minutes
  score?: number
}

export interface QuizResult {
  quizId: string
  moduleId: string
  score: number
  totalQuestions: number
  correctAnswers: number
  completedAt: Date
  timeSpent: number
  attempts: number
}

export interface FlashcardProgress {
  setId: string
  totalCards: number
  masteredCards: number
  difficultCards: number
  lastStudied?: Date
  streakDays: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt?: Date
  progress: number
  maxProgress: number
}

export interface UserProgress {
  // Basic Info
  userId: string
  username: string
  email: string
  joinedAt: Date
  lastActive: Date

  // Course Progress
  currentModule: number
  overallProgress: number
  lessonsCompleted: LessonProgress[]
  quizResults: QuizResult[]
  flashcardProgress: FlashcardProgress[]

  // Achievements & Stats
  achievements: Achievement[]
  totalStudyTime: number // in minutes
  streakDays: number
  longestStreak: number
  totalPoints: number

  // Learning Preferences
  dailyGoal: number // minutes per day
  preferredStudyTime: "morning" | "afternoon" | "evening"
  notifications: boolean
}

interface ProgressStore {
  userProgress: UserProgress | null
  setUserProgress: (progress: UserProgress) => void
  updateLessonProgress: (lessonId: string, moduleId: string, timeSpent: number) => void
  addQuizResult: (result: Omit<QuizResult, "completedAt">) => void
  updateFlashcardProgress: (setId: string, masteredCards: number, difficultCards: number) => void
  unlockAchievement: (achievementId: string) => void
  updateDailyStreak: () => void
  getTotalProgress: () => number
  getModuleProgress: (moduleId: string) => number
  getAchievementProgress: () => { unlocked: number; total: number }
  getOverallProgress: () => number
  initializeProgress: (userId: string, username: string, email: string) => void
}

const defaultAchievements: Achievement[] = [
  {
    id: "first-lesson",
    title: "Getting Started",
    description: "Complete your first lesson",
    icon: "🎯",
    progress: 0,
    maxProgress: 1,
  },
  {
    id: "first-quiz",
    title: "Quiz Master",
    description: "Pass your first quiz",
    icon: "🧠",
    progress: 0,
    maxProgress: 1,
  },
  {
    id: "week-streak",
    title: "Consistent Learner",
    description: "Study for 7 days in a row",
    icon: "🔥",
    progress: 0,
    maxProgress: 7,
  },
  {
    id: "module-complete",
    title: "Module Master",
    description: "Complete your first module",
    icon: "🏆",
    progress: 0,
    maxProgress: 1,
  },
  {
    id: "flashcard-master",
    title: "Memory Champion",
    description: "Master 100 flashcards",
    icon: "🧩",
    progress: 0,
    maxProgress: 100,
  },
  {
    id: "speed-learner",
    title: "Speed Learner",
    description: "Complete 5 lessons in one day",
    icon: "⚡",
    progress: 0,
    maxProgress: 5,
  },
]

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      userProgress: null,

      setUserProgress: (progress) => set({ userProgress: progress }),

      updateLessonProgress: (lessonId, moduleId, timeSpent) =>
        set((state) => {
          if (!state.userProgress) return state

          const existingLesson = state.userProgress.lessonsCompleted.find((l) => l.lessonId === lessonId)

          const updatedLessons = existingLesson
            ? state.userProgress.lessonsCompleted.map((l) =>
                l.lessonId === lessonId
                  ? { ...l, completed: true, completedAt: new Date(), timeSpent: l.timeSpent + timeSpent }
                  : l,
              )
            : [
                ...state.userProgress.lessonsCompleted,
                {
                  lessonId,
                  moduleId,
                  completed: true,
                  completedAt: new Date(),
                  timeSpent,
                },
              ]

          const totalStudyTime = state.userProgress.totalStudyTime + timeSpent
          const overallProgress = get().getTotalProgress()

          return {
            userProgress: {
              ...state.userProgress,
              lessonsCompleted: updatedLessons,
              totalStudyTime,
              overallProgress,
              lastActive: new Date(),
            },
          }
        }),

      addQuizResult: (result) =>
        set((state) => {
          if (!state.userProgress) return state

          const newResult: QuizResult = {
            ...result,
            completedAt: new Date(),
          }

          const existingQuizIndex = state.userProgress.quizResults.findIndex((q) => q.quizId === result.quizId)
          const updatedQuizResults =
            existingQuizIndex >= 0
              ? state.userProgress.quizResults.map((q, index) =>
                  index === existingQuizIndex ? { ...newResult, attempts: q.attempts + 1 } : q,
                )
              : [...state.userProgress.quizResults, { ...newResult, attempts: 1 }]

          return {
            userProgress: {
              ...state.userProgress,
              quizResults: updatedQuizResults,
              lastActive: new Date(),
            },
          }
        }),

      updateFlashcardProgress: (setId, masteredCards, difficultCards) =>
        set((state) => {
          if (!state.userProgress) return state

          const existingSetIndex = state.userProgress.flashcardProgress.findIndex((f) => f.setId === setId)
          const updatedFlashcardProgress =
            existingSetIndex >= 0
              ? state.userProgress.flashcardProgress.map((f, index) =>
                  index === existingSetIndex
                    ? {
                        ...f,
                        masteredCards,
                        difficultCards,
                        lastStudied: new Date(),
                      }
                    : f,
                )
              : [
                  ...state.userProgress.flashcardProgress,
                  {
                    setId,
                    totalCards: masteredCards + difficultCards,
                    masteredCards,
                    difficultCards,
                    lastStudied: new Date(),
                    streakDays: 1,
                  },
                ]

          return {
            userProgress: {
              ...state.userProgress,
              flashcardProgress: updatedFlashcardProgress,
              lastActive: new Date(),
            },
          }
        }),

      unlockAchievement: (achievementId) =>
        set((state) => {
          if (!state.userProgress) return state

          const updatedAchievements = state.userProgress.achievements.map((a) =>
            a.id === achievementId && !a.unlockedAt ? { ...a, unlockedAt: new Date(), progress: a.maxProgress } : a,
          )

          return {
            userProgress: {
              ...state.userProgress,
              achievements: updatedAchievements,
            },
          }
        }),

      updateDailyStreak: () =>
        set((state) => {
          if (!state.userProgress) return state

          const today = new Date()
          const lastActive = new Date(state.userProgress.lastActive)
          const daysDiff = Math.floor((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24))

          let newStreakDays = state.userProgress.streakDays

          if (daysDiff === 1) {
            // Consecutive day
            newStreakDays += 1
          } else if (daysDiff > 1) {
            // Streak broken
            newStreakDays = 1
          }

          const longestStreak = Math.max(state.userProgress.longestStreak, newStreakDays)

          return {
            userProgress: {
              ...state.userProgress,
              streakDays: newStreakDays,
              longestStreak,
              lastActive: today,
            },
          }
        }),

      getTotalProgress: () => {
        const state = get()
        if (!state.userProgress) return 0

        const totalLessons = 85 // Total lessons across all modules
        const completedLessons = state.userProgress.lessonsCompleted.length
        return Math.round((completedLessons / totalLessons) * 100)
      },

      getModuleProgress: (moduleId) => {
        const state = get()
        if (!state.userProgress) return 0

        const moduleLessons = {
          "module-1": 8,
          "module-2": 12,
          "module-3": 15,
          "module-4": 18,
          "module-5": 14,
          "module-6": 10,
          "module-7": 8,
        }

        const totalLessons = moduleLessons[moduleId as keyof typeof moduleLessons] || 0
        const completedLessons = state.userProgress.lessonsCompleted.filter((l) => l.moduleId === moduleId).length

        return Math.round((completedLessons / totalLessons) * 100)
      },

      getAchievementProgress: () => {
        const state = get()
        if (!state.userProgress) return { unlocked: 0, total: 0 }

        const unlocked = state.userProgress.achievements.filter((a) => a.unlockedAt).length
        const total = state.userProgress.achievements.length

        return { unlocked, total }
      },

      getOverallProgress: () => {
        const state = get()
        if (!state.userProgress) return 0
        return state.userProgress.overallProgress
      },

      initializeProgress: (userId: string, username: string, email: string) => {
        const newProgress = initializeUserProgress(userId, username, email)
        set({ userProgress: newProgress })
      },
    }),
    {
      name: "react-course-progress",
    },
  ),
)

// Initialize default user progress
export const initializeUserProgress = (userId: string, username: string, email: string): UserProgress => ({
  userId,
  username,
  email,
  joinedAt: new Date(),
  lastActive: new Date(),
  currentModule: 1,
  overallProgress: 0,
  lessonsCompleted: [],
  quizResults: [],
  flashcardProgress: [],
  achievements: defaultAchievements,
  totalStudyTime: 0,
  streakDays: 0,
  longestStreak: 0,
  totalPoints: 0,
  dailyGoal: 30,
  preferredStudyTime: "evening",
  notifications: true,
})
