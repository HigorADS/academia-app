import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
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

export default function App() {
  return <BrowserRouter><AuthProvider><Routes><Route path="/" element={<Home />} /><Route path="/login" element={<ValidationLogin />} /><Route path="/registro" element={<ValidationRegister />} /><Route element={<ProtectedRoute />}><Route path="/registros" element={<Records />} /><Route path="/registros/novo" element={<NewRecord />} /></Route><Route path="/404" element={<NotFound />} /><Route path="*" element={<Navigate to="/404" replace />} /></Routes></AuthProvider></BrowserRouter>
}
