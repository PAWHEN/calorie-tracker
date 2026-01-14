import React, { useState, useEffect } from 'react'
import Onboarding from './components/Onboarding'
import Dashboard from './components/Dashboard'
import FoodLogger from './components/FoodLogger'
import Navbar from './components/Navbar'
import './index.css'

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fittrack_user')
    return saved ? JSON.parse(saved) : null
  })

  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('fittrack_logs')
    const today = new Date().toLocaleDateString()
    const allLogs = saved ? JSON.parse(saved) : {}
    return allLogs[today] || []
  })

  const [steps, setSteps] = useState(() => {
    const saved = localStorage.getItem('fittrack_steps')
    const today = new Date().toLocaleDateString()
    const allSteps = saved ? JSON.parse(saved) : {}
    return allSteps[today] || 0
  })

  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem('fittrack_points')
    return saved ? parseInt(saved) : 0
  })

  useEffect(() => {
    if (user) localStorage.setItem('fittrack_user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    const today = new Date().toLocaleDateString()
    const saved = localStorage.getItem('fittrack_logs')
    const allLogs = saved ? JSON.parse(saved) : {}
    allLogs[today] = logs
    localStorage.setItem('fittrack_logs', JSON.stringify(allLogs))
  }, [logs])

  useEffect(() => {
    const today = new Date().toLocaleDateString()
    const saved = localStorage.getItem('fittrack_steps')
    const allSteps = saved ? JSON.parse(saved) : {}
    allSteps[today] = steps
    localStorage.setItem('fittrack_steps', JSON.stringify(allSteps))

    // Gamification: 10k steps
    if (steps === 10000) {
      setPoints(prev => prev + 50)
    }
  }, [steps])

  useEffect(() => {
    localStorage.setItem('fittrack_points', points.toString())
  }, [points])

  if (!user) {
    return <Onboarding onComplete={setUser} />
  }

  return (
    <div className="app-container">
      <Navbar points={points} />
      <main style={{ padding: '80px 20px 100px 20px', maxWidth: '600px', margin: '0 auto' }}>
        <Dashboard user={user} logs={logs} steps={steps} setSteps={setSteps} />
        <FoodLogger onLogFood={(food) => setLogs([...logs, food])} />
      </main>
    </div>
  )
}

export default App
