import { useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import ValidationLogin from './pages/ValidationLogin'
import ValidationRegister from './pages/ValidationRegister'
import Records from './pages/Records'
import NewRecord from './pages/NewRecord'
import Home from './pages/Home'
import Contato from './pages/Contato'
import Planos from './pages/Planos'
import Modalidades from './pages/Modalidades'
import DashboardAluno from './pages/DashboardAluno'
import PainelAdmin from './pages/PainelAdmin'
import Footer from './components/Footer/index.jsx'
import CatalogNavbar from './components/CatalogNavbar.jsx'
import './App.css'
import './validation.css'

function NotFound() {
  return <main className="page-state"><h1>Página não encontrada</h1><Link to="/">Voltar ao início</Link></main>
}

function CatalogActions({ isLightMode, onToggleTheme, onBack }) {
  return <div className="catalog-actions"><button className="app-voltar" type="button" onClick={onBack}>← Voltar para o início</button><button className="catalog-theme" type="button" onClick={onToggleTheme} aria-label="Alternar tema">{isLightMode ? '🌙' : '☀️'}</button></div>
}

function AppRoutes() {
  const navigate = useNavigate()
  const [isLightMode, setIsLightMode] = useState(false)

  function navegarPara(tela) {
    const destinos = { home: '/', login: '/login', contato: '/contato', planos: '/planos', modalidades: '/modalidades' }
    navigate(destinos[tela] || '/')
  }

  function escolherPlano(plano) {
    window.alert(`Plano escolhido: ${plano.titulo}`)
  }

  function verModalidade(modalidade) {
    window.alert(`Modalidade: ${modalidade.titulo}\nHorário: ${modalidade.horario}`)
  }

  function sair() {
    navigate('/login')
  }

  return <Routes>
    <Route path="/" element={<><Home isLightMode={isLightMode} onNavigate={navegarPara} onToggleTheme={() => setIsLightMode((valor) => !valor)} /><Footer /></>} />
    <Route path="/login" element={<ValidationLogin />} />
    <Route path="/registro" element={<ValidationRegister />} />
    <Route path="/contato" element={<div className={`catalog-page${isLightMode ? ' light-mode' : ''}`}><CatalogNavbar isLightMode={isLightMode} onNavigate={navegarPara} onToggleTheme={() => setIsLightMode((valor) => !valor)} /><Contato onVoltar={() => navegarPara('home')} /><Footer /></div>} />
    <Route path="/planos" element={<div className={`catalog-page${isLightMode ? ' light-mode' : ''}`}><CatalogActions isLightMode={isLightMode} onToggleTheme={() => setIsLightMode((valor) => !valor)} onBack={() => navegarPara('home')} /><Planos isLightMode={isLightMode} onChoose={escolherPlano} /><Footer /></div>} />
    <Route path="/modalidades" element={<div className={`catalog-page${isLightMode ? ' light-mode' : ''}`}><CatalogActions isLightMode={isLightMode} onToggleTheme={() => setIsLightMode((valor) => !valor)} onBack={() => navegarPara('home')} /><Modalidades isLightMode={isLightMode} onDetails={verModalidade} /><Footer /></div>} />
    <Route path="/dashboard" element={<DashboardAluno onSair={sair} />} />
    <Route path="/admin" element={<PainelAdmin onSair={sair} />} />
    <Route element={<ProtectedRoute />}><Route path="/registros" element={<Records />} /><Route path="/registros/novo" element={<NewRecord />} /></Route>
    <Route path="/404" element={<NotFound />} />
    <Route path="*" element={<Navigate to="/404" replace />} />
  </Routes>
}

export default function App() {
  return <BrowserRouter><AuthProvider><AppRoutes /></AuthProvider></BrowserRouter>
}
