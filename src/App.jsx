import { useState } from 'react'
import Login from './pages/Login'
import DashboardAluno from './pages/DashboardAluno'
import PainelAdmin from './pages/PainelAdmin'

function App() {
  const [telaAtual, setTelaAtual] = useState('login')

  function entrarNaArea(tipoDeAcesso) {
    setTelaAtual(tipoDeAcesso)
  }

  if (telaAtual === 'dashboard') {
  return (
    <DashboardAluno onSair={() => setTelaAtual('login')} />
  )
}

if (telaAtual === 'admin') {
  return (
    <PainelAdmin onSair={() => setTelaAtual('login')} />
  )
}


  return <Login onLoginSucesso={entrarNaArea} />
}

export default App
