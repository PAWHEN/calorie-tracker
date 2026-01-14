import React from 'react'

const History = () => {
    const allLogs = JSON.parse(localStorage.getItem('fittrack_logs') || '{}')
    const allSteps = JSON.parse(localStorage.getItem('fittrack_steps') || '{}')

    const dates = Object.keys(allLogs).sort((a, b) => new Date(b) - new Date(a))

    return (
        <div className="history animate-fade" style={{ marginTop: '30px' }}>
            <h3 style={{ marginBottom: '15px' }}>Past Activity</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {dates.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No history yet.</p>}
                {dates.map(date => {
                    const dayLogs = allLogs[date] || []
                    const daySteps = allSteps[date] || 0
                    const dayCals = dayLogs.reduce((sum, item) => sum + item.calories, 0)

                    return (
                        <div key={date} className="glass-card" style={{ padding: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span style={{ fontWeight: 'bold' }}>{date}</span>
                                <span style={{ color: 'var(--accent)' }}>⭐ {daySteps >= 10000 ? '+50 pts' : ''}</span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.9rem' }}>
                                <div style={{ color: 'var(--text-muted)' }}>Calories: <span style={{ color: 'var(--text)' }}>{dayCals} kcal</span></div>
                                <div style={{ color: 'var(--text-muted)' }}>Steps: <span style={{ color: 'var(--text)' }}>{daySteps}</span></div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default History
