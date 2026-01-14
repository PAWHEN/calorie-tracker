import React, { useState, useEffect, useRef } from 'react'
import History from './History'

const Dashboard = ({ user, logs, steps, setSteps }) => {
    const [isTracking, setIsTracking] = useState(false)
    const lastUpdate = useRef(0)
    const threshold = 12 // Magnitude threshold for a step
    const timeout = 300 // ms between steps to avoid double counting

    useEffect(() => {
        let handleMotion = (event) => {
            const acc = event.accelerationIncludingGravity
            if (!acc) return

            const magnitude = Math.sqrt(acc.x ** 2 + acc.y ** 2 + acc.z ** 2)
            const now = Date.now()

            if (magnitude > threshold && (now - lastUpdate.current) > timeout) {
                setSteps(prev => Math.min(prev + 1, 10000))
                lastUpdate.current = now
            }
        }

        if (isTracking) {
            window.addEventListener('devicemotion', handleMotion)
        }

        return () => window.removeEventListener('devicemotion', handleMotion)
    }, [isTracking, setSteps])

    const toggleTracking = async () => {
        if (!isTracking) {
            // Request permission for iOS 13+
            if (typeof DeviceMotionEvent.requestPermission === 'function') {
                try {
                    const response = await DeviceMotionEvent.requestPermission()
                    if (response === 'granted') {
                        setIsTracking(true)
                    } else {
                        alert('Permission denied for motion sensors')
                    }
                } catch (e) {
                    console.error(e)
                }
            } else {
                // Non-iOS or older devices
                setIsTracking(true)
            }
        } else {
            setIsTracking(false)
        }
    }

    const caloriesConsumed = logs.reduce((sum, item) => sum + (item.calories || 0), 0)
    const remaining = user.calorieGoal - caloriesConsumed
    const goal = user.calorieGoal || 2000 // Fallback to avoid division by zero
    const progress = Math.min((caloriesConsumed / goal) * 100, 100)

    const stepGoal = 10000
    const stepProgress = Math.min((steps / stepGoal) * 100, 100)

    return (
        <div className="dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>

            {/* Calorie Ring */}
            <div className="glass-card" style={{ padding: '30px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'relative', width: '200px', height: '200px', margin: '0 auto' }}>
                    <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
                        <circle cx="50" cy="50" r="45" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                        <circle cx="50" cy="50" r="45" fill="transparent" stroke="var(--primary)" strokeWidth="8"
                            strokeDasharray="283" strokeDashoffset={283 - (283 * (isNaN(progress) ? 0 : progress)) / 100}
                            strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
                    </svg>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '4px' }}>{remaining}</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Remaining kcal</p>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '30px' }}>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Goal</p>
                        <p style={{ fontWeight: '600' }}>{user.calorieGoal}</p>
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Eaten</p>
                        <p style={{ fontWeight: '600', color: 'var(--secondary)' }}>{caloriesConsumed}</p>
                    </div>
                </div>
            </div>

            {/* Steps Counter */}
            <div className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Automatic Step Tracker</p>
                        <h3 style={{ fontSize: '1.5rem' }}>{steps.toLocaleString()} / {stepGoal.toLocaleString()}</h3>
                    </div>
                    <div style={{ background: isTracking ? 'var(--accent)' : 'rgba(255,255,255,0.1)', padding: '8px 12px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 'bold', transition: 'all 0.3s' }}>
                        {isTracking ? '📡 Live' : '⏸️ Paused'}
                    </div>
                </div>

                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${stepProgress}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.5s ease' }}></div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <button onClick={toggleTracking} className="btn-primary" style={{
                        background: isTracking ? 'var(--secondary)' : 'var(--primary)',
                        fontSize: '0.9rem'
                    }}>
                        {isTracking ? 'Stop Tracking' : 'Start Auto Tracker'}
                    </button>
                    <button onClick={() => setSteps(Math.min(steps + 1000, 10000))} className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-border)', boxShadow: 'none', fontSize: '0.9rem' }}>
                        +1k (Mock)
                    </button>
                </div>
            </div>

            {/* Today's Meals Table */}
            <div className="glass-card" style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '15px', fontSize: '1.1rem' }}>Today's Meals</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Time</th>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Food</th>
                                <th style={{ textAlign: 'right', padding: '10px' }}>Calories</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.length === 0 && (
                                <tr>
                                    <td colSpan="3" style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)' }}>No meals logged yet</td>
                                </tr>
                            )}
                            {logs.map(log => (
                                <tr key={log.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '10px' }}>{log.timestamp.split(' ')[0]}</td>
                                    <td style={{ padding: '10px' }}>{log.name} {log.volume && `(${log.volume})`}</td>
                                    <td style={{ padding: '10px', textAlign: 'right', fontWeight: 'bold' }}>{log.calories} kcal</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <History />
        </div>
    )
}

export default Dashboard

