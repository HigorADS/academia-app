import { useState } from 'react'
import Home from './pages/Home'
import Login from './pages/Login'
import Contato from './pages/Contato'
import DashboardAluno from './pages/DashboardAluno'
import PainelAdmin from './pages/PainelAdmin'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [telaAtual, setTelaAtual] = useState('home')

  function navegarPara(tela) {
    setTelaAtual(tela)
  }

  function entrarNaArea(tipo) {
    setTelaAtual(tipo)
  }

  function sair() {
    setTelaAtual('login')
  }

  if (telaAtual === 'login') {
    return <Login onLoginSucesso={entrarNaArea} onVoltar={() => setTelaAtual('home')} />
  }

  if (telaAtual === 'dashboard') {
    return <DashboardAluno onSair={sair} />
  }

  if (telaAtual === 'admin') {
    return <PainelAdmin onSair={sair} />
  }

  if (telaAtual === 'contato') {
    return <><Contato onVoltar={() => setTelaAtual('home')} /><Footer onNavigate={navegarPara} /></>
  }

  return <><Home onNavigate={navegarPara} /><Footer onNavigate={navegarPara} /></>
}

export default App
