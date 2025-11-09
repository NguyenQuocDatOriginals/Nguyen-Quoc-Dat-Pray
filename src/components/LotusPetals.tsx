import { useEffect, useState } from 'react'
import './LotusPetals.css'

interface LotusPetalsProps {
  show: boolean
}

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  rotation: number
  createdAt: number
}

const LotusPetals = ({ show }: LotusPetalsProps) => {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    if (show) {
      const now = Date.now()
      const initialPetals: Petal[] = Array.from({ length: 200 }, (_, i) => ({
        id: now + i,
        left: Math.random() * 100,
        delay: Math.random() * 4,
        duration: 3 + Math.random() * 2,
        size: 20 + Math.random() * 20,
        rotation: Math.random() * 360,
        createdAt: now
      }))
      
      setPetals(initialPetals)

      const interval = setInterval(() => {
        const currentTime = Date.now()
        const newPetals: Petal[] = Array.from({ length: 10 }, (_, i) => ({
          id: currentTime + Math.random() + i,
          left: Math.random() * 100,
          delay: 0,
          duration: 3 + Math.random() * 2,
          size: 20 + Math.random() * 20,
          rotation: Math.random() * 360,
          createdAt: currentTime
        }))
        
        setPetals(prev => {
          const filtered = prev.filter(petal => {
            const age = (currentTime - petal.createdAt) / 1000
            return age < (petal.delay + petal.duration + 1)
          })
          return [...filtered, ...newPetals]
        })
      }, 250)

      return () => clearInterval(interval)
    } else {
      setPetals([])
    }
  }, [show])

  if (!show) return null

  return (
    <div className="lotus-petals-container">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="lotus-petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            transform: `rotate(${petal.rotation}deg)`
          }}
        >
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id={`gradient-${petal.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FFB6C1', stopOpacity: 0.9 }} />
                <stop offset="100%" style={{ stopColor: '#FF69B4', stopOpacity: 0.7 }} />
              </linearGradient>
            </defs>
            <ellipse
              cx="50"
              cy="50"
              rx="25"
              ry="40"
              fill={`url(#gradient-${petal.id})`}
              opacity="0.9"
            />
            <ellipse
              cx="50"
              cy="45"
              rx="20"
              ry="35"
              fill="rgba(255, 182, 193, 0.5)"
            />
          </svg>
        </div>
      ))}
    </div>
  )
}

export default LotusPetals