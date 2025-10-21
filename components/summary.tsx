"use client"

import { Button } from "@/components/ui/button"
import type { WorkSession } from "@/app/page"
import { FlowingSandBackground } from "./flowing-sand-background"

type SummaryProps = {
  session: WorkSession
  onReset: () => void
  onContinue: () => void
}

export function Summary({ session, onReset, onContinue }: SummaryProps) {
  const formatDuration = (ms: number) => {
    const hours = Math.floor(ms / 3600000)
    const minutes = Math.floor((ms % 3600000) / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)

    if (hours > 0) {
      return `${hours}小时${minutes}分钟`
    } else if (minutes > 0) {
      return `${minutes}分钟${seconds}秒`
    } else {
      return `${seconds}秒`
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-4 bg-[#221e10] overflow-hidden">
      <FlowingSandBackground />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 w-full max-w-lg text-center backdrop-blur-sm bg-black/60 p-8 rounded-xl shadow-2xl border border-yellow-500/20">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-8 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">
          恭喜您完成工作
        </h1>

        <div className="mb-8">
          <h2 className="text-2xl text-yellow-300 mb-3">今日工作时长</h2>
          <p className="text-6xl font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
            {formatDuration(session.duration)}
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl text-yellow-300 mb-3">今日收入</h2>
          <p className="text-7xl font-bold text-yellow-400 drop-shadow-[0_0_25px_rgba(250,204,21,0.6)]">
            <span className="text-5xl align-middle">¥</span>
            {session.earnings.toFixed(2)}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={onReset}
            variant="outline"
            className="flex-1 px-6 py-3 rounded-lg text-lg font-bold transition-all duration-300 bg-transparent text-yellow-400 hover:bg-yellow-500/20 border-2 border-yellow-500/50 hover:border-yellow-400"
          >
            重新设置
          </Button>
          <Button
            onClick={onContinue}
            className="flex-1 px-6 py-3 rounded-lg text-lg font-bold transition-all duration-300 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-400 hover:to-yellow-500 shadow-lg shadow-yellow-500/40"
          >
            继续上班
          </Button>
        </div>
      </div>
    </div>
  )
}
