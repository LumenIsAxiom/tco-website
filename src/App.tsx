import { Routes, Route, Navigate } from 'react-router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Gameplay from './pages/Gameplay'
import ItemPage from './pages/ItemPage'
import Glitches from './pages/Glitches'
import Drama from './pages/Drama'
import Credits from './pages/Credits'
import Login from './pages/Login'
import Admin from './pages/Admin'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/Home" replace />} />
          <Route path="/Home" element={<Home />} />

          <Route path="/Gameplay" element={<Navigate to="/Gameplay/Gears" replace />} />
          <Route path="/Gameplay/:category" element={<Gameplay />} />
          <Route path="/Gameplay/:category/:value" element={<ItemPage />} />

          <Route path="/Glitches" element={<Glitches />} />
          <Route path="/Drama" element={<Drama />} />
          <Route path="/Credits" element={<Credits />} />

          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />

          <Route path="*" element={<Navigate to="/Home" replace />} />
        </Routes>
      </main>
    </>
  )
}