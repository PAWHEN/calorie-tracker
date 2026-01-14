import React, { useState } from 'react'

const Onboarding = ({ onComplete }) => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'male',
        weight: '',
        height: '',
        activity: '1.2'
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const { gender, weight, height, age, activity } = formData
        const w = parseFloat(weight)
        const h = parseFloat(height)
        const a = parseFloat(age)

        // Mifflin-St Jeor Equation
        let bmr = (10 * w) + (6.25 * h) - (5 * a)
        bmr = gender === 'male' ? bmr + 5 : bmr - 161

        const calorieGoal = Math.round(bmr * parseFloat(activity))

        onComplete({ ...formData, calorieGoal })
    }

    return (
        <div className="onboarding-screen animate-fade" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '20px'
        }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Fit Aavrom Guys</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Let's set up your personalized profile</p>

            <form onSubmit={handleSubmit} className="glass-card" style={{
                padding: '30px',
                width: '100%',
                maxWidth: '400px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Name</label>
                    <input type="text" name="name" placeholder="Enter your name" required onChange={handleChange} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Age</label>
                        <input type="number" name="age" placeholder="25" required onChange={handleChange} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Gender</label>
                        <select name="gender" onChange={handleChange}>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Weight (kg)</label>
                        <input type="number" name="weight" placeholder="70" required onChange={handleChange} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Height (cm)</label>
                        <input type="number" name="height" placeholder="175" required onChange={handleChange} />
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Activity Level</label>
                    <select name="activity" onChange={handleChange}>
                        <option value="1.2">Sedentary</option>
                        <option value="1.375">Lightly Active</option>
                        <option value="1.55">Moderately Active</option>
                        <option value="1.725">Very Active</option>
                    </select>
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>Get Started</button>
            </form>
        </div>
    )
}

export default Onboarding
