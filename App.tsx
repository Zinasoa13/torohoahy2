"use client"

import { useState } from "react"
import { ThemeProvider } from "./contexts/ThemeContext"
import { Content } from "./components/Content"
import { ScreenContent } from "./components/ScreenContext"
import { AudioContent } from "./components/AudioContent"

export default function Page() {
  const [currentView, setCurrentView] = useState<"main" | "audio" | "screen">("main")

  const handleNavigateToAudio = () => {
    setCurrentView("audio")
  }

  const handleNavigateToScreen = () => {
    setCurrentView("screen")
  }

  const handleBackToMain = () => {
    setCurrentView("main")
  }

  return (
    <ThemeProvider>
      {currentView === "main" && (
        <Content onNavigateToAudio={handleNavigateToAudio} onNavigateToScreen={handleNavigateToScreen} />
      )}
      {currentView === "audio" && <AudioContent />}
      {currentView === "screen" && <ScreenContent />}
    </ThemeProvider>
  )
}
