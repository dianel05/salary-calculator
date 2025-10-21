"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import type { SalaryConfig, WorkSession } from "@/app/page"
import { FlowingSandBackground } from "./flowing-sand-background"

type WorkingTimerProps = {
  config: SalaryConfig
  onStop: (session: WorkSession) => void
}

export function WorkingTimer({ config, onStop }: WorkingTimerProps) {
  const [elapsedTime, setElapsedTime] = useState(0)
  const [earnings, setEarnings] = useState(0)
  const startTimeRef = useRef(Date.now())
  const lastCoinDropRef = useRef(0)
  const animationFrameRef = useRef<number>()
  const sandContainerRef = useRef<HTMLDivElement>(null)

  // Calculate hourly rate
  const hourlyRate = config.monthlySalary / (config.dailyHours * config.workDays)
  const ratePerMillisecond = hourlyRate / (60 * 60 * 1000)

  const createSandParticle = () => {
    if (!sandContainerRef.current) return

    const particle = document.createElement("div")
    const isGolden = Math.random() > 0.3 // 70% golden, 30% white
    const size = Math.random() * 10 + 4 // 4-14px 钻石

    // 钻石形状：正方形旋转形成钻石效果
    particle.className = "absolute pointer-events-none"
    particle.style.width = `${size}px`
    particle.style.height = `${size}px`
    particle.style.left = `${Math.random() * 100}%`
    particle.style.top = "-20px"
    particle.style.backgroundColor = isGolden
      ? `rgba(${244 + Math.random() * 10}, ${192 + Math.random() * 20}, ${37 + Math.random() * 10}, ${0.8 + Math.random() * 0.2})`
      : `rgba(255, 255, 255, ${0.7 + Math.random() * 0.3})`
    particle.style.boxShadow = isGolden
      ? `0 0 ${size * 2}px rgba(244, 192, 37, 0.6)`
      : `0 0 ${size}px rgba(255, 255, 255, 0.7)`
    particle.style.animation = `fall ${2.5 + Math.random() * 1.5}s ease-out`
    particle.style.animationDelay = `${Math.random() * 0.2}s`
    // 移除模糊以提升性能

    sandContainerRef.current.appendChild(particle)

    setTimeout(() => {
      particle.remove()
    }, 4500)
  }

  const triggerSandDrop = () => {
    // 钻石雨效果 - 性能优化版
    for (let i = 0; i < 15; i++) {
      setTimeout(createSandParticle, i * 50)
    }
  }

  useEffect(() => {
    const updateDisplay = () => {
      const now = Date.now()
      const elapsed = now - startTimeRef.current
      setElapsedTime(elapsed)

      const currentEarnings = elapsed * ratePerMillisecond
      setEarnings(currentEarnings)

      if (currentEarnings - lastCoinDropRef.current >= 10) {
        triggerSandDrop()
        lastCoinDropRef.current = Math.floor(currentEarnings / 10) * 10
      }

      animationFrameRef.current = requestAnimationFrame(updateDisplay)
    }

    animationFrameRef.current = requestAnimationFrame(updateDisplay)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [ratePerMillisecond])

  const formatTime = (ms: number) => {
    const hours = String(Math.floor(ms / 3600000)).padStart(2, "0")
    const minutes = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0")
    const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")
    const centiseconds = String(Math.floor((ms % 1000) / 100)).padStart(1, "0")
    return `${hours}:${minutes}:${seconds}.${centiseconds}`
  }

  const handleStop = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    onStop({
      startTime: startTimeRef.current,
      earnings,
      duration: elapsedTime,
    })
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#221e10] p-4">
      <FlowingSandBackground />

      <div ref={sandContainerRef} className="absolute inset-0 z-10 pointer-events-none" />

      <div className="relative z-20 flex flex-col items-center justify-center text-center">
        <div className="mb-12">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
            {formatTime(elapsedTime)}
          </h1>
          <p className="text-lg text-yellow-300/90 mt-3 font-medium">上班时间</p>
        </div>

        <div className="flex flex-col items-center mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold text-yellow-300 mb-4">累计金额</h2>
          <p className="text-7xl md:text-9xl font-bold text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.6)]">
            ¥{earnings.toFixed(2)}
          </p>
        </div>

        <Button
          onClick={handleStop}
          className="rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-600 px-12 py-4 text-xl font-bold text-black transition-transform hover:scale-105 active:scale-100 shadow-lg shadow-yellow-500/50 hover:from-yellow-400 hover:to-yellow-500"
        >
          下班
        </Button>
      </div>
    </div>
  )
}
