import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import './Navbar.css'

export default function Navbar() {
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))

    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  return (
    <div id="Navdiv">
      <nav id="Linkdiv">
        <NavLink to="/Home" end className="link">Home</NavLink>
        <NavLink to="/Gameplay" className="link">Gameplay</NavLink>
        <NavLink to="/Glitches" className="link">Glitches</NavLink>
        <NavLink to="/Drama" className="link">Drama</NavLink>
        <NavLink to="/Credits" className="link">Credits</NavLink>
      </nav>

      {session ? (
        <NavLink to="/admin" className="link auth-link">Admin panel</NavLink>
      ) : (
        <NavLink to="/login" className="link auth-link">Login</NavLink>
      )}
    </div>
  )
}