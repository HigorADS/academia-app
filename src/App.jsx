import Planos from './pages/Planos'
import Modalidades from './pages/Modalidades'
import './App.css'

function App() {
  function escolherPlano(plano) {
    window.alert(`Plano escolhido: ${plano.titulo}`)
  }

  function verModalidade(modalidade) {
    window.alert(
      `Modalidade: ${modalidade.titulo}\nHorário: ${modalidade.horario}`
    )
  }

  return (
    <>
      <Planos onChoose={escolherPlano} />

      <Modalidades onDetails={verModalidade} />
    </>
  )
}

export default App
