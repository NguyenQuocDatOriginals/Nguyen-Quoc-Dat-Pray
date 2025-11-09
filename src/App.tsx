import { useState, useRef } from 'react'
import './App.css'
import Altar from './components/Altar'
import PrayerForm from './components/PrayerForm'
import LotusPetals from './components/LotusPetals'

interface IncenseStick {
  id: string
  wish: string
}

function App() {
  const [isLighting, setIsLighting] = useState(false)
  const [incenseSticks, setIncenseSticks] = useState<IncenseStick[]>([])
  const [showPetals, setShowPetals] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const hasPlayedAudio = useRef(false)

  const handlePray = (wish: string) => {
    if (!wish.trim()) return

    setShowPetals(true)

    if (!hasPlayedAudio.current && audioRef.current) {
      const audio = audioRef.current
      audio.volume = 0
      
      audio.play().catch(err => {
        console.log('Không thể tự động phát nhạc:', err)
      })

      hasPlayedAudio.current = true

      const fadeInDuration = 5000
      const fadeInSteps = 50
      const volumeIncrement = 1 / fadeInSteps
      const stepInterval = fadeInDuration / fadeInSteps
      
      let currentStep = 0
      const fadeInInterval = setInterval(() => {
        currentStep++
        if (currentStep <= fadeInSteps && audio) {
          audio.volume = Math.min(currentStep * volumeIncrement, 1)
        } else {
          clearInterval(fadeInInterval)
        }
      }, stepInterval)
    }

    setIsLighting(true)

    setTimeout(() => {
      setIncenseSticks(prev => {
        if (prev.length >= 10) {
          return [{ id: `${Date.now()}-0`, wish }]
        }
        return [...prev, { id: `${Date.now()}-${prev.length}`, wish }]
      })
      setIsLighting(false)
    }, 2000)
  }

  return (
    <div className="app">
      <LotusPetals show={showPetals} />
      
      <audio 
        ref={audioRef}
        src="/One Chant One Heart.mp3"
        loop
        preload="auto"
      />
      
      <div className="container">
        
        <Altar 
          isLighting={isLighting} 
          incenseSticks={incenseSticks}
        />
        
        <PrayerForm onPray={handlePray} isLighting={isLighting} />
      </div>
    </div>
  )
}

export default App