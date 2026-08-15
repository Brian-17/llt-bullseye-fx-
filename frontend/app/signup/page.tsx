'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('Welcome to LLT Bull\'seye FX')
    console.log(form)
  }

  return (
    <main style={{background: '#0A0A0A', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'}}>
      <div style={{maxWidth: '400px', width: '100%'}}>
        <h1 style={{fontSize: '36px', fontWeight: '900', color: '#FFD700', marginBottom: '10px'}}>Create Account</h1>
        <p style={{color: '#999', marginBottom: '30px'}}>Join LLT Bull'seye FX Trading Academy</p>
        
        <form onSubmit={handleSubmit}>
          <input placeholder="Full Name" required onChange={e => setForm({...form, name: e.target.value})} style={{width: '100%', padding: '14px', marginBottom: '15px', background: '#1A1A1A', border: '1px solid #333', borderRadius: '8px', color: 'white'}} />
          <input placeholder="Email Address" type="email" required onChange={e => setForm({...form, email: e.target.value})} style={{width: '100%', padding: '14px', marginBottom: '15px', background: '#1A1A1A', border: '1px solid #333', borderRadius: '8px', color: 'white'}} />
          <input placeholder="Phone Number" onChange={e => setForm({...form, phone: e.target.value})} style={{width: '100%', padding: '14px', marginBottom: '15px', background: '#1A1A1A', border: '1px solid #333', borderRadius: '8px', color: 'white'}} />
          <input placeholder="Create Password" type="password" required onChange={e => setForm({...form, password: e.target.value})} style={{width: '100%', padding: '14px', marginBottom: '20px', background: '#1A1A1A', border: '1px solid #333', borderRadius: '8px', color: 'white'}} />
          
          <button type="submit" style={{width: '100%', padding: '16px', background: 'linear-gradient(90deg, #FF6B00, #FF8C00)', color: 'white', fontWeight: 'bold', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer'}}>Create Account</button>
        </form>
        
        {message && <p style={{color: '#FFD700', marginTop: '20px', textAlign: 'center', fontSize: '18px', fontWeight: 'bold'}}>{message}</p>}
        
        <p style={{color: '#666', marginTop: '20px', textAlign: 'center'}}>Already have an account? <Link href="/login" style={{color: '#FFD700'}}>Login</Link></p>
        <Link href="/" style={{display: 'block', marginTop: '15px', padding: '12px', border: '2px solid #FF6B00', color: '#FF6B00', textAlign: 'center', borderRadius: '8px', textDecoration: 'none'}}>← Back to Home</Link>
      </div>
    </main>
  )
}
