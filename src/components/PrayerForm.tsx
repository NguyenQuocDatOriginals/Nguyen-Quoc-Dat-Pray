import { useState } from 'react'
import './PrayerForm.css'

interface PrayerFormProps {
  onPray: (wish: string) => void
  isLighting: boolean
}

const PrayerForm = ({ onPray, isLighting }: PrayerFormProps) => {
  const [wish, setWish] = useState('')
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (wish.trim() && !isLighting && !hasSubmitted) {
      onPray(wish)
      setHasSubmitted(true)
    }
  }

  const handleFocus = () => {
    if (hasSubmitted) {
      setWish('')
      setHasSubmitted(false)
    }
  }

  return (
    <div className="prayer-form-container">
      <form onSubmit={handleSubmit} className="prayer-form">
        <div className="form-group">
          <div className="originals-text">Nguyễn Quốc Đạt Originals</div>
          <label htmlFor="wish">Điều ước của bạn là gì?</label>
          <textarea
            id="wish"
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            onFocus={handleFocus}
            placeholder="Nhập những mong ước, nguyện cầu của bạn"
            rows={4}
            disabled={isLighting}
            className="wish-input"
          />
        </div>
        
        <button 
          type="submit" 
          className={`pray-button ${isLighting ? 'lighting' : ''}`}
          disabled={isLighting || !wish.trim() || hasSubmitted}
        >
          {isLighting ? (
            <>
              <span className="button-spinner"></span>
              Đang thắp nhang...
            </>
          ) : hasSubmitted ? (
            'Đã thắp nhang!'
          ) : (
            'Thắp nhang'
          )}
        </button>
      </form>
    </div>
  )
}

export default PrayerForm