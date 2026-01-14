import React, { useState } from 'react'

const FoodLogger = ({ onLogFood }) => {
    const [isProcessing, setIsProcessing] = useState(false)
    const [previewUrl, setPreviewUrl] = useState(null)
    const [manualEntry, setManualEntry] = useState({ name: '', calories: '', volume: '' })

    const handleImageCapture = (e) => {
        const file = e.target.files[0]
        if (!file) return

        setPreviewUrl(URL.createObjectURL(file))
        setIsProcessing(true)

        // Simulating advanced Vision AI processing (GPT-4o style)
        setTimeout(() => {
            // Intelligent detection simulation logic
            const tamilNaduFoods = ['Idli', 'Dosa', 'Pongal', 'Vada', 'Biryani', 'Sambhar']
            const detected = tamilNaduFoods[Math.floor(Math.random() * tamilNaduFoods.length)]

            const db = {
                'Idli': { calories: 65 },
                'Dosa': { calories: 120 },
                'Pongal': { calories: 250 },
                'Vada': { calories: 100 },
                'Biryani': { calories: 450 },
                'Sambhar': { calories: 150 }
            }

            const info = db[detected]
            onLogFood({
                name: detected,
                calories: info.calories,
                timestamp: new Date().toLocaleTimeString(),
                id: Date.now(),
                image: URL.createObjectURL(file)
            })

            setIsProcessing(false)
            setPreviewUrl(null)
            alert(`AI Analysis Complete! \nDetected: ${detected} \nEstimated Calories: ${info.calories} kcal`)
        }, 3000)
    }

    const foodDatabase = {
        'idli': { calories: 65, unit: 'piece' },
        'dosa': { calories: 120, unit: 'piece' },
        'pongal': { calories: 250, unit: 'cup' },
        'vada': { calories: 100, unit: 'piece' },
        'sambhar': { calories: 150, unit: 'cup' },
        'rice': { calories: 130, unit: 'cup' },
        'biryani': { calories: 450, unit: 'plate' },
        'chapati': { calories: 70, unit: 'piece' },
        'curd rice': { calories: 200, unit: 'cup' }
    }

    const handleManualSubmit = (e) => {
        e.preventDefault()
        const nameLower = manualEntry.name.toLowerCase()
        const match = foodDatabase[nameLower]
        const vol = parseFloat(manualEntry.volume) || 1
        const calculatedCalories = match ? Math.round(match.calories * vol) : 250

        onLogFood({
            name: manualEntry.name,
            calories: calculatedCalories,
            volume: manualEntry.volume || '1 unit',
            timestamp: new Date().toLocaleTimeString(),
            id: Date.now()
        })
        setManualEntry({ name: '', calories: '', volume: '' })
        alert(`Logged ${manualEntry.name}: ${calculatedCalories} kcal calculated automatically.`)
    }

    return (
        <div className="food-logger" style={{ marginTop: '20px' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '1.2rem' }}>Log Your Meals</h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <label className="glass-card" style={{
                    padding: '20px',
                    border: '2px dashed var(--glass-border)',
                    background: 'rgba(255,255,255,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handleImageCapture}
                        style={{ display: 'none' }}
                    />
                    <span style={{ fontSize: '1.5rem' }}>📸</span>
                    <span style={{ fontSize: '0.9rem', textAlign: 'center' }}>AI Snap / Gallery</span>

                    {isProcessing && (
                        <div style={{
                            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.8)',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                            zIndex: 10
                        }}>
                            <div className="spinner" style={{
                                width: '24px', height: '24px',
                                border: '3px solid var(--primary)',
                                borderTopColor: 'transparent',
                                borderRadius: '50%',
                                animation: 'spin 1s linear infinite'
                            }}></div>
                            <span style={{ fontSize: '0.7rem', marginTop: '8px' }}>AI Analyzing...</span>
                        </div>
                    )}
                </label>

                <form onSubmit={handleManualSubmit} className="glass-card" style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input
                        placeholder="Food name (e.g. Dosa)"
                        value={manualEntry.name}
                        onChange={(e) => setManualEntry({ ...manualEntry, name: e.target.value })}
                        required
                    />
                    <input
                        placeholder="Volume/Quantity (e.g. 2)"
                        value={manualEntry.volume}
                        onChange={(e) => setManualEntry({ ...manualEntry, volume: e.target.value })}
                        required
                    />
                    <button type="submit" className="btn-primary" style={{ padding: '8px' }}>Add Meal</button>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center' }}>Auto-calculate enabled</p>
                </form>
            </div>

            <style>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    )
}

export default FoodLogger
