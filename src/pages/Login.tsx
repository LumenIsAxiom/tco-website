import { useState } from 'react'
import { useNavigate } from 'react-router'
import { supabase } from '../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
    } else {
      navigate('/admin')
    }
  }

  return(
    <form className="login" onSubmit={handleSubmit}>
      <h1>Admin login</h1>

      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email}
        onChange={(e) => setEmail(e.target.value)} required />

      <label htmlFor="password">Password</label>
      <input id="password" type="password" value={password}
        onChange={(e) => setPassword(e.target.value)} required />

      {error && <p className="error">{error}</p>}

      <button type="submit">Log in</button>
    </form>
  )
}