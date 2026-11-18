import { useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import ValidationLogin from './pages/ValidationLogin'
import ValidationRegister from './pages/ValidationRegister'
import Records from './pages/Records'
import NewRecord from './pages/NewRecord'
import Home from './pages/Home'
import './App.css'
import './validation.css'

function NotFound() { return <main className="page-state"><h1>Página não encontrada</h1><Link to="/">Voltar ao início</Link></main> }

function AppRoutes() {
  const navigate = useNavigate()
  const [isLightMode, setIsLightMode] = useState(false)

  function onNavigate(destination) {
    if (destination === 'login') navigate('/login')
    if (destination === 'contato') document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
    if (destination === 'planos') document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' })
    if (destination === 'modalidades') document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return <Routes><Route path="/" element={<Home onNavigate={onNavigate} isLightMode={isLightMode} onToggleTheme={() => setIsLightMode((mode) => !mode)} />} /><Route path="/login" element={<ValidationLogin />} /><Route path="/registro" element={<ValidationRegister />} /><Route element={<ProtectedRoute />}><Route path="/registros" element={<Records />} /><Route path="/registros/novo" element={<NewRecord />} /></Route><Route path="/404" element={<NotFound />} /><Route path="*" element={<Navigate to="/404" replace />} /></Routes>
}

export default function App() {
  return <BrowserRouter><AuthProvider><AppRoutes /></AuthProvider></BrowserRouter>
}
