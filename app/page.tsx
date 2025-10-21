"use client"

import { useState, useEffect } from "react"
import { SetupForm } from "@/components/setup-form"
import { WorkingTimer } from "@/components/working-timer"
import { Summary } from "@/components/summary"

export type SalaryConfig = {
  monthlySalary: number
  dailyHours: number
  workDays: number
}

export type WorkSession = {
  startTime: number
  earnings: number
  duration: number
}

export default function Home() {
  const [screen, setScreen] = useState<"setup" | "working" | "summary">("setup")
  const [config, setConfig] = useState<SalaryConfig | null>(null)
  const [session, setSession] = useState<WorkSession | null>(null)

  // Load config from localStorage on mount
  useEffect(() => {
    const savedConfig = localStorage.getItem("salaryConfig")
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig))
    }
  }, [])

  const handleStart = (newConfig: SalaryConfig) => {
    setConfig(newConfig)
    localStorage.setItem("salaryConfig", JSON.stringify(newConfig))
    setScreen("working")
  }

  const handleStop = (workSession: WorkSession) => {
    setSession(workSession)
    setScreen("summary")
  }

  const handleReset = () => {
    setConfig(null)
    setSession(null)
    localStorage.removeItem("salaryConfig")
    setScreen("setup")
  }

  const handleContinue = () => {
    setScreen("working")
  }

  return (
    <main className="min-h-screen">
      {screen === "setup" && <SetupForm onStart={handleStart} initialConfig={config} />}
      {screen === "working" && config && <WorkingTimer config={config} onStop={handleStop} />}
      {screen === "summary" && session && (
        <Summary session={session} onReset={handleReset} onContinue={handleContinue} />
      )}
    </main>
  )
}
