'use client'

import p5 from 'p5'
import { useEffect, useRef } from 'react'

interface SketchProps {
  className?: string
}

export const Sketch = ({ className }: SketchProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const sketch = (p: p5) => {
      interface Square {
        x: number
        y: number
        width: number
        height: number
        color?: string
      }

      let squares: Square[] = []
      let canvasWidth: number
      let canvasHeight: number
      const bgColor = '#0F172A'
      const lineColor = '#1E293B'
      const white = '#141E30'
      const colors = ['#3B82F6', '#10B981', '#F59E0B']

      p.setup = () => {
        const container = containerRef.current
        if (!container) return
        canvasWidth = container.offsetWidth
        canvasHeight = container.offsetHeight
        const canvas = p.createCanvas(canvasWidth, canvasHeight)
        canvas.style('display', 'block')
        generateMondrian()
      }

      p.draw = () => {
        drawMondrian()
        p.noLoop()
      }

      const generateMondrian = () => {
        const size = p.max(canvasWidth, canvasHeight)
        const step = size / 7

        squares = [{
          x: 0,
          y: 0,
          width: canvasWidth,
          height: canvasHeight
        }]

        for (let i = step; i < size; i += step) {
          splitSquaresWith({ y: i })
          splitSquaresWith({ x: i })
        }

        const numColored = p.floor(p.random(4, 8))
        for (let i = 0; i < numColored; i++) {
          const randomSquare = squares[p.floor(p.random(squares.length))]
          randomSquare.color = colors[i % colors.length]
        }
      }

      const splitSquaresWith = (coordinates: { x?: number; y?: number }) => {
        const { x, y } = coordinates

        for (let i = squares.length - 1; i >= 0; i--) {
          const square = squares[i]

          if (x && x > square.x && x < square.x + square.width) {
            if (p.random() > 0.5) {
              squares.splice(i, 1)
              splitOnX(square, x)
            }
          }

          if (y && y > square.y && y < square.y + square.height) {
            if (p.random() > 0.5) {
              squares.splice(i, 1)
              splitOnY(square, y)
            }
          }
        }
      }

      const splitOnX = (square: Square, splitAt: number) => {
        const squareA: Square = {
          x: square.x,
          y: square.y,
          width: square.width - (square.width - splitAt + square.x),
          height: square.height
        }

        const squareB: Square = {
          x: splitAt,
          y: square.y,
          width: square.width - splitAt + square.x,
          height: square.height
        }

        squares.push(squareA)
        squares.push(squareB)
      }

      const splitOnY = (square: Square, splitAt: number) => {
        const squareA: Square = {
          x: square.x,
          y: square.y,
          width: square.width,
          height: square.height - (square.height - splitAt + square.y)
        }

        const squareB: Square = {
          x: square.x,
          y: splitAt,
          width: square.width,
          height: square.height - splitAt + square.y
        }

        squares.push(squareA)
        squares.push(squareB)
      }

      const drawMondrian = () => {
        p.background(bgColor)
        p.strokeWeight(2)
        p.stroke(lineColor)

        for (let i = 0; i < squares.length; i++) {
          const square = squares[i]

          if (square.color) {
            const c = p.color(square.color)
            c.setAlpha(40)
            p.fill(c)
          } else {
            p.fill(white)
          }

          p.rect(square.x, square.y, square.width, square.height)
        }
      }

      p.windowResized = () => {
        const container = containerRef.current
        if (!container) return
        canvasWidth = container.offsetWidth
        canvasHeight = container.offsetHeight
        p.resizeCanvas(canvasWidth, canvasHeight)
        squares = []
        generateMondrian()
        p.redraw()
      }
    }

    const p5Instance = new p5(sketch, containerRef.current)

    return () => {
      p5Instance.remove()
    }
  }, [])

  return <div ref={containerRef} className={className}></div>
}
