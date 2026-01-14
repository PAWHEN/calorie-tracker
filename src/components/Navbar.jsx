import React from 'react'

const Navbar = ({ points }) => {
    return (
        <nav className="glass-card" style={{
            position: 'fixed',
            top: '15px',
            left: '15px',
            right: '15px',
            padding: '12px 20px',
            zIndex: 100,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderRadius: '15px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', borderRadius: '8px' }}></div>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Fit Aavrom Guys</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Points</span>
                    <span style={{ fontWeight: 'bold', color: 'var(--accent)' }}>⭐ {points}</span>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
