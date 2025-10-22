"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useProgressStore } from "@/lib/progress-store"

interface AchievementNotificationProps {
  achievementId: string
  onClose: () => void
}

export function AchievementNotification({ achievementId, onClose }: AchievementNotificationProps) {
  const { userProgress } = useProgressStore()
  const [isVisible, setIsVisible] = useState(true)

  const achievement = userProgress?.achievements.find((a) => a.id === achievementId)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300)
    }, 5000)

    return () => clearTimeout(timer)
  }, [onClose])

  if (!achievement || !achievement.unlockedAt) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.9 }}
          className="fixed top-4 right-4 z-50 w-80"
        >
          <Card className="border-primary/50 bg-primary/5 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <Trophy className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-primary">Achievement Unlocked!</span>
                    </div>
                    <div className="font-semibold">{achievement.title}</div>
                    <div className="text-sm text-muted-foreground">{achievement.description}</div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsVisible(false)
                    setTimeout(onClose, 300)
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Hook to manage achievement notifications
export function useAchievementNotifications() {
  const [notifications, setNotifications] = useState<string[]>([])

  const showAchievement = (achievementId: string) => {
    setNotifications((prev) => [...prev, achievementId])
  }

  const hideAchievement = (achievementId: string) => {
    setNotifications((prev) => prev.filter((id) => id !== achievementId))
  }

  return {
    notifications,
    showAchievement,
    hideAchievement,
  }
}
