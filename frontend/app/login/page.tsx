'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('Logging in...')
    // We'll connect this to Supabase next
    console.log(form)
  }

  return (
    <main style={{background: 'linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', position: 'relative', overflow: 'hidden'}}>
      
      {/* Orange Glow Background */}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 30%, rgba(255,107,0,0.15), transparent 50%)'}}></div>
      
      <div style={{position: 'relative', zIndex: 10, maxWidth: '400px', width: '100%'}}>
        
        {/* Logo/Header */}
        <div style={{textAlign: 'center', marginBottom: '40px'}}>
          <h1 style={{fontSize: '40px', fontWeight: '900', marginBottom: '10px'}}>
            <span style={{color: 'white'}}>LLT </span>
            <span style={{background: 'linear-gradient(90deg, #FF6B00, #FFA500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Bull'seye</span>
            <span style={{background: 'linear-gradient(90deg, #FFA500, #FFD700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}> FX</span>
          </h1>
          <p style={{color: '#FFD700', fontSize: '14px', fontWeight: '600', letterSpacing: '2px'}}>PRECISION. DISCIPLINE. EXECUTION.</p>
        </div>

        {/* Login Card */}
        <div style={{background: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: '16px', padding: '40px 30px', boxShadow: '0 0 40px rgba(255,107,0,0.1)'}}>
          <h2 style={{fontSize: '28px', fontWeight: '800', color: '#FFD700', marginBottom: '8px', textAlign: 'center'}}>Welcome Back</h2>
          <p style={{color: '#888', marginBottom: '30px', textAlign: 'center', fontSize: '14px'}}>Login to your trading account</p>
          
          <form onSubmit={handleSubmit}>
            <div style={{marginBottom: '20px'}}>
              <label style={{display: 'block', color: '#FFD700', fontSize: '12px', fontWeight: '600', marginBottom: '8px', letterSpacing: '1px'}}>EMAIL ADDRESS</label>
              <input 
                placeholder="you@email.com" 
                type="email" 
                required 
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})} 
                style={{width: '100%', padding: '14px', background: '#0A0A0A', border: '2px solid #333', borderRadius: '10px', color: 'white', fontSize: '15px', outline: 'none', transition: 'border 0.3s'}}
                onFocus={e => e.target.style.border = '2px solid #FF6B00'}
                onBlur={e => e.target.style.border = '2px solid #333'}
              />
            </div>
            
            <div style={{marginBottom: '25px'}}>
              <label style={{display: 'block', color: '#FFD700', fontSize: '12px', fontWeight: '600', marginBottom: '8px', letterSpacing: '1px'}}>PASSWORD</label>
              <input 
                placeholder="••••••••" 
                type="password" 
                required 
                value={form.password}
                onChange={e => setForm({...form, password: e.target.value})} 
                style={{width: '100%', padding: '14px', background: '#0A0A0A', border: '2px solid #333', borderRadius: '10px', color: 'white', fontSize: '15px', outline: 'none', transition: 'border 0.3s'}}
                onFocus={e => e.target.style.border = '2px solid #FF6B00'}
                onBlur={e => e.target.style.border = '2px solid #333'}
              />
            </div>
            
            <button 
              type="submit" 
              style={{width: '100%', padding: '16px', background: 'linear-gradient(90deg, #FF6B00, #FF8C00)', color: 'white', fontWeight: 'bold', border: 'none', borderRadius: '10px', fontSize: '16px', cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 4px 15px rgba(255,107,0,0.3)'}}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              LOGIN TO DASHBOARD
            </button>
          </form>
          
          {message && <p style={{color: '#FFD700', marginTop: '20px', textAlign: 'center', fontWeight: '600'}}>{message}</p>}
          
          <div style={{marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #2A2A2A', textAlign: 'center'}}>
            <p style={{color: '#666', fontSize: '14px'}}>Don't have an account? <Link href="/signup" style={{color: '#FF6B00', fontWeight: '700', textDecoration: 'none'}}>Sign Up</Link></p>
          </div>
        </div>

        <Link href="/" style={{display: 'block', marginTop: '20px', padding: '14px', border: '2px solid #FF6B00', color: '#FF6B00', textAlign: 'center', borderRadius: '10px', textDecoration: 'none', fontWeight: '700', transition: 'background 0.3s'}}
          onMouseOver={e => e.currentTarget.style.background = 'rgba(255,107,0,0.1)'}
          onMouseOut={e => e.currentTarget.style.background = 'transparent'}
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  )
}
