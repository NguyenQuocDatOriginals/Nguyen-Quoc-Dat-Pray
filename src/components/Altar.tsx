import './Altar.css'

interface IncenseStick {
  id: string
  wish: string
}

interface AltarProps {
  isLighting: boolean
  incenseSticks: IncenseStick[]
}

const Altar = ({ isLighting, incenseSticks }: AltarProps) => {

  return (
    <div className="altar-container">
      <div className="altar">
        <div className="incense-burner">
          <div className="ash"></div>
          
          <div className="incense-sticks">
            {incenseSticks.map((stick, index) => {
              let offsetX = 0
              let offsetY = 0
              let tiltAngle = 0
              
              if (index === 0) {
                offsetX = -4
                offsetY = 0
                tiltAngle = 0
              } else {
                const sideIndex = Math.floor((index - 1) / 2)
                const isRight = (index - 1) % 2 === 0
                const distance = 8 + sideIndex * 8
                
                offsetX = (isRight ? distance : -distance) - 4
                offsetY = 0
                tiltAngle = isRight ? (sideIndex * 0.5 + 1) : -(sideIndex * 0.5 + 1)
              }
              
              return (
                <div 
                  key={stick.id} 
                  className="incense-stick"
                  style={{
                    left: `calc(50% + ${offsetX}px)`,
                    top: `calc(50% + ${offsetY}px)`,
                    animationDelay: `${index * 0.15}s`,
                    transform: `translate(-50%, -50%) rotate(${tiltAngle}deg)`,
                    zIndex: 14 + index
                  }}
                  title={stick.wish}
                >
                  <div className={`stick ${isLighting ? 'lighting' : ''}`}></div>
                  {!isLighting && (
                    <div className="smoke">
                      <div className="smoke-particle"></div>
                      <div className="smoke-particle"></div>
                      <div className="smoke-particle"></div>
                      <div className="smoke-particle"></div>
                      <div className="smoke-particle"></div>
                      <div className="smoke-particle"></div>
                    </div>
                  )}
                  <div className="glow"></div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Altar