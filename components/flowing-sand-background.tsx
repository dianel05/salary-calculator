"use client"

import { useEffect, useRef } from "react"

export function FlowingSandBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // 超轻量级钻石系统 - 性能优先
    const particles: Array<{
      x: number
      y: number
      size: number
      speedY: number
      speedX: number
      opacity: number
      color: string
      rotation: number
      rotationSpeed: number
    }> = []

    // 只保留25个清晰小钻石（无模糊）
    for (let i = 0; i < 25; i++) {
      const isGolden = Math.random() > 0.3
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 2,
        speedY: Math.random() * 0.6 + 0.3,
        speedX: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.8 + 0.4,
        color: isGolden ? "244, 192, 37" : "255, 255, 255",
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
      })
    }

    // 12个中等大小圆形（模拟模糊效果，但用圆形代替）
    for (let i = 0; i < 12; i++) {
      const isGolden = Math.random() > 0.2
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 20 + 10,
        speedY: Math.random() * 0.4 + 0.2,
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.3 + 0.15,
        color: isGolden ? "244, 192, 37" : "255, 240, 200",
        rotation: 0,
        rotationSpeed: 0,
      })
    }

    // 减少到2个光团
    const glowClusters: Array<{
      x: number
      y: number
      size: number
      opacity: number
      pulseOffset: number
    }> = []

    for (let i = 0; i < 2; i++) {
      glowClusters.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 150 + 100,
        opacity: Math.random() * 0.2 + 0.1,
        pulseOffset: Math.random() * Math.PI * 2,
      })
    }

    // 底部波浪粒子减少到15个
    const waveParticles: Array<{
      x: number
      y: number
      size: number
      opacity: number
      offset: number
    }> = []

    for (let i = 0; i < 15; i++) {
      waveParticles.push({
        x: (canvas.width / 15) * i,
        y: canvas.height - Math.random() * 100,
        size: Math.random() * 5 + 2,
        opacity: Math.random() * 0.4 + 0.2,
        offset: Math.random() * Math.PI * 2,
      })
    }

    // 绘制钻石形状函数
    const drawDiamond = (x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      
      ctx.beginPath()
      ctx.moveTo(0, -size) // 上顶点
      ctx.lineTo(size, 0) // 右顶点
      ctx.lineTo(0, size) // 下顶点
      ctx.lineTo(-size, 0) // 左顶点
      ctx.closePath()
      
      ctx.restore()
    }

    let time = 0
    let frameCount = 0

    // 超优化的动画循环 - 降低到15fps
    const animate = () => {
      frameCount++
      
      // 每 4 帧才更新一次（约15fps，节省性能）
      if (frameCount % 4 === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        time += 0.02

        // 绘制光团
        glowClusters.forEach((cluster) => {
          const pulse = Math.sin(time * 2 + cluster.pulseOffset) * 0.1 + 0.9
          const gradient = ctx.createRadialGradient(
            cluster.x,
            cluster.y,
            0,
            cluster.x,
            cluster.y,
            cluster.size * pulse
          )
          gradient.addColorStop(0, `rgba(244, 192, 37, ${cluster.opacity * pulse})`)
          gradient.addColorStop(0.5, `rgba(244, 192, 37, ${cluster.opacity * 0.3 * pulse})`)
          gradient.addColorStop(1, "rgba(244, 192, 37, 0)")

          ctx.fillStyle = gradient
          ctx.fillRect(cluster.x - cluster.size, cluster.y - cluster.size, cluster.size * 2, cluster.size * 2)

          // 缓慢移动光团
          cluster.x += Math.sin(time * 0.5 + cluster.pulseOffset) * 0.5
          cluster.y += Math.cos(time * 0.3 + cluster.pulseOffset) * 0.3

          // 边界回绕
          if (cluster.x < -cluster.size) cluster.x = canvas.width + cluster.size
          if (cluster.x > canvas.width + cluster.size) cluster.x = -cluster.size
          if (cluster.y < -cluster.size) cluster.y = canvas.height + cluster.size
          if (cluster.y > canvas.height + cluster.size) cluster.y = -cluster.size
        })

        // 底部渐变光晕 - 增强金色效果
        const gradient = ctx.createLinearGradient(0, canvas.height - 200, 0, canvas.height)
        gradient.addColorStop(0, "rgba(244, 192, 37, 0)")
        gradient.addColorStop(0.5, "rgba(244, 192, 37, 0.2)")
        gradient.addColorStop(1, "rgba(244, 192, 37, 0.35)")
        ctx.fillStyle = gradient
        ctx.fillRect(0, canvas.height - 200, canvas.width, 200)

        // 绘制底部波浪粒子（简化版）
        waveParticles.forEach((particle, index) => {
          const waveY = Math.sin(time + particle.offset + index * 0.1) * 20

          ctx.beginPath()
          ctx.arc(particle.x, particle.y + waveY, particle.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(244, 192, 37, ${particle.opacity})`
          ctx.fill()

          particle.x += 0.2
          if (particle.x > canvas.width + 20) {
            particle.x = -20
          }
        })

        // 绘制粒子 - 极简版无模糊
        particles.forEach((particle) => {
          ctx.fillStyle = `rgba(${particle.color}, ${particle.opacity})`

          if (particle.size <= 8) {
            // 小粒子画钻石
            drawDiamond(particle.x, particle.y, particle.size, particle.rotation)
            ctx.fill()
            
            // 旋转钻石
            particle.rotation += particle.rotationSpeed
          } else {
            // 大粒子画圆形（更快）
            ctx.beginPath()
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
            ctx.fill()
          }

          // 更新位置 - 简化的波浪效果
          const waveEffect = Math.sin(time + particle.y * 0.01) * 1
          particle.y += particle.speedY
          particle.x += particle.speedX + waveEffect

          // 粒子超出边界时重置
          if (particle.y > canvas.height + particle.size * 2) {
            particle.y = -particle.size * 2
            particle.x = Math.random() * canvas.width
          }
          if (particle.x < -particle.size * 2) {
            particle.x = canvas.width + particle.size * 2
          }
          if (particle.x > canvas.width + particle.size * 2) {
            particle.x = -particle.size * 2
          }
        })
      }

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
}
