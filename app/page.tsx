"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { MainContent } from "@/components/main-content"
import { useAppStore } from "@/lib/store"

export default function DashboardPage() {
  const router = useRouter()
  const { currentWorkspaceId, workspaces, isAuthenticated } = useAppStore()
  const [theme, setTheme] = useState<"light" | "dark">("dark")
  const [isLoading, setIsLoading] = useState(true)

  const currentWorkspace = workspaces.find((ws) => ws.id === currentWorkspaceId)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/signin")
      return
    }
    setIsLoading(false)
  }, [isAuthenticated, router])

  const handleThemeToggle = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    document.documentElement.classList.toggle("dark")
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background text-foreground transition-colors duration-300">
      <Sidebar />
      {currentWorkspace && (
        <MainContent workspace={currentWorkspace.name} theme={theme} onThemeToggle={handleThemeToggle} />
      )}
    </div>
  )
}
