import React, { useState } from 'react'
import api from '../services/api'
import { setToken } from '../services/auth'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const nav = useNavigate()

  async function submit(e) {
    e.preventDefault()
    setError(null)
    try {
      const res = await api.post('/auth/login', { email, password })
      setToken(res.data.token, res.data.email)
      nav('/')
    } catch (err) {
      setError(err?.response?.data || err.message)
    }
  }

  return (
    <div style={{padding:20}}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div>
          <label>Email</label><br />
          <input value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button type="submit" style={{marginTop:8}}>Login</button>
      </form>
      {error && <div style={{color:'red', marginTop:8}}>{JSON.stringify(error)}</div>}
    </div>
  )
}
