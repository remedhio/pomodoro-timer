import { useEffect, useState } from "react"

function App() {
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    console.log('useeffect is called');
    window.setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000)
  }, [])

  return (
    <>
      <h1>My Pomodoro Timer</h1>
      <p>集中力を高める、時間管理テクニックです ⏰<br />
        25分間の作業と、5分間の休憩を繰り返し、生産性を向上させましょう！</p>
      <div>{timer}</div>
      <button>再生する</button>
      <button>停止する</button>
    </>
  )
}

export default App
