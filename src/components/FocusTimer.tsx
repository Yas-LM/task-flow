import { useEffect, useState } from 'react'

const initialSeconds = 25 * 60

export function FocusTimer() {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return

    const interval = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setRunning(false)
          return 0
        }
        return current - 1
      })
    }, 1000)

    return () => window.clearInterval(interval)
  }, [running])

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  function resetTimer() {
    setRunning(false)
    setSeconds(initialSeconds)
  }

  return (
    <div className="focus-timer">
      <div className="timer-value" aria-live="polite">
        {String(minutes).padStart(2, '0')}:{String(remainingSeconds).padStart(2, '0')}
      </div>
      <div className="timer-actions">
        <button type="button" onClick={() => setRunning((current) => !current)}>
          {running ? 'Pause' : 'Démarrer'}
        </button>
        <button type="button" onClick={resetTimer}>
          Réinitialiser
        </button>
      </div>
    </div>
  )
}
