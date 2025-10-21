"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { SalaryConfig } from "@/app/page"
import { FlowingSandBackground } from "./flowing-sand-background"

type SetupFormProps = {
  onStart: (config: SalaryConfig) => void
  initialConfig: SalaryConfig | null
}

export function SetupForm({ onStart, initialConfig }: SetupFormProps) {
  const [monthlySalary, setMonthlySalary] = useState(initialConfig?.monthlySalary || 10000)
  const [dailyHours, setDailyHours] = useState(initialConfig?.dailyHours || 8)
  const [workDays, setWorkDays] = useState(initialConfig?.workDays || 22)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onStart({ monthlySalary, dailyHours, workDays })
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#221e10]">
      <FlowingSandBackground />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center p-6 sm:p-12">
        <div className="w-full rounded-2xl bg-black/60 p-10 sm:p-12 shadow-2xl backdrop-blur-md border border-primary/20">
          <h2 className="text-5xl sm:text-6xl font-bold text-center text-yellow-400 mb-12 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">
            实时工资计算器
          </h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <Label htmlFor="monthly-salary" className="block text-lg font-medium text-yellow-300 mb-3">
                月薪 (人民币)
              </Label>
              <Input
                id="monthly-salary"
                type="number"
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(Number(e.target.value))}
                className="w-full rounded-lg border-2 border-yellow-500/40 bg-black/50 py-4 px-5 text-lg text-yellow-100 placeholder:text-yellow-200/40 focus:border-yellow-500 focus:ring-yellow-500/50 transition duration-300"
                placeholder="请输入您的月薪"
                required
                min="0"
              />
            </div>

            <div>
              <Label htmlFor="daily-hours" className="block text-lg font-medium text-yellow-300 mb-3">
                每天工作小时数
              </Label>
              <Input
                id="daily-hours"
                type="number"
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="w-full rounded-lg border-2 border-yellow-500/40 bg-black/50 py-4 px-5 text-lg text-yellow-100 placeholder:text-yellow-200/40 focus:border-yellow-500 focus:ring-yellow-500/50 transition duration-300"
                placeholder="请输入每天工作小时数"
                required
                min="0"
                step="0.5"
              />
            </div>

            <div>
              <Label htmlFor="work-days" className="block text-lg font-medium text-yellow-300 mb-3">
                当月工作天数
              </Label>
              <Input
                id="work-days"
                type="number"
                value={workDays}
                onChange={(e) => setWorkDays(Number(e.target.value))}
                className="w-full rounded-lg border-2 border-yellow-500/40 bg-black/50 py-4 px-5 text-lg text-yellow-100 placeholder:text-yellow-200/40 focus:border-yellow-500 focus:ring-yellow-500/50 transition duration-300"
                placeholder="请输入当月工作天数"
                required
                min="1"
              />
            </div>

            <Button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-600 py-4 px-6 text-xl font-bold text-black shadow-lg shadow-yellow-500/40 hover:from-yellow-400 hover:to-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-black transition duration-300 ease-in-out"
            >
              上班
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
