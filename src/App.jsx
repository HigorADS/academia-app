import { useState } from 'react'
import Home from './pages/Home'
import Login from './pages/Login'
import Contato from './pages/Contato'
import Planos from './pages/Planos'
import Modalidades from './pages/Modalidades'
import DashboardAluno from './pages/DashboardAluno'
import PainelAdmin from './pages/PainelAdmin'
import Footer from './components/Footer/index.jsx'
import CatalogNavbar from './components/CatalogNavbar.jsx'
import './App.css'

function App() {
  const [telaAtual, setTelaAtual] = useState('home')
  const [isLightMode, setIsLightMode] = useState(false)

  function navegarPara(tela) {
    setTelaAtual(tela)
  }

  function entrarNaArea(tipo) {
    setTelaAtual(tipo)
  }

  function sair() {
    setTelaAtual('login')
  }

  function escolherPlano(plano) {
    window.alert(`Plano escolhido: ${plano.titulo}`)
  }

  function verModalidade(modalidade) {
    window.alert(
      `Modalidade: ${modalidade.titulo}\nHorário: ${modalidade.horario}`,
    )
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
    return (
      <div className={`catalog-page${isLightMode ? ' light-mode' : ''}`}>
        <CatalogNavbar isLightMode={isLightMode} onNavigate={navegarPara} onToggleTheme={() => setIsLightMode((valor) => !valor)} />
        <Contato onVoltar={() => setTelaAtual('home')} />
        <Footer />
      </div>
    )
  }

  if (telaAtual === 'planos') {
    return (
      <div className={`catalog-page${isLightMode ? ' light-mode' : ''}`}>
        <div className="catalog-actions">
          <button className="app-voltar" type="button" onClick={() => setTelaAtual('home')}>
            ← Voltar para o início
          </button>
          <button className="catalog-theme" type="button" onClick={() => setIsLightMode((valor) => !valor)} aria-label="Alternar tema">
            {isLightMode ? '🌙' : '☀️'}
          </button>
        </div>
        <Planos isLightMode={isLightMode} onChoose={escolherPlano} />
        <Footer />
      </div>
    )
  }

  if (telaAtual === 'modalidades') {
    return (
      <div className={`catalog-page${isLightMode ? ' light-mode' : ''}`}>
        <div className="catalog-actions">
          <button className="app-voltar" type="button" onClick={() => setTelaAtual('home')}>
            ← Voltar para o início
          </button>
          <button className="catalog-theme" type="button" onClick={() => setIsLightMode((valor) => !valor)} aria-label="Alternar tema">
            {isLightMode ? '🌙' : '☀️'}
          </button>
        </div>
        <Modalidades isLightMode={isLightMode} onDetails={verModalidade} />
        <Footer />
      </div>
    )
  }

  return (
    <>
      <Home isLightMode={isLightMode} onNavigate={navegarPara} onToggleTheme={() => setIsLightMode((valor) => !valor)} />
      <Footer />
    </>
  )
}

export default App
