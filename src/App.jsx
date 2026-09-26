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
    return <DashboardAluno />
  }

  if (telaAtual === 'admin') {
    return <PainelAdmin />
  }

  return <Login onLoginSucesso={entrarNaArea} />
}

export default App
