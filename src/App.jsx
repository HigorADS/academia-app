import './App.css'

import Button from './components/Button'
import Button2 from './components/Button2'
import CardModalidade from './components/CardModalidade'
import CardPlano from './components/CardPlano'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Contato from './pages/Contato'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="inicio" className="secao-teste">
          <h1>Teste dos componentes</h1>

          <h2>Botões</h2>

          <div className="botoes-teste">
            <Button />
            <Button2 />
          </div>
        </section>

        <section id="servicos" className="secao-teste">
          <h2>Cards de modalidades</h2>

          <div className="cards-teste">
            <CardModalidade
              titulo="Musculação"
              descricao="Treinos completos para ganho de força e massa muscular."
              link="#contato"
            />

            <CardModalidade
              titulo="Funcional"
              descricao="Exercícios dinâmicos para melhorar sua resistência e mobilidade."
              link="#contato"
            />

            <CardModalidade
              titulo="Crossfit"
              descricao="Treinos intensos para superar seus limites."
              link="#contato"
            />
          </div>
        </section>

        <section id="planos" className="secao-teste">
          <h2>Cards de planos</h2>

          <div className="cards-teste">
            <CardPlano
              titulo="Básico"
              preco="R$ 79"
              beneficios={[
                'Acesso à musculação',
                'Treino personalizado',
                'Acesso de segunda a sexta',
              ]}
              link="#contato"
            />

            <CardPlano
              titulo="Premium"
              preco="R$ 129"
              destaque
              beneficios={[
                'Acesso ilimitado',
                'Todas as modalidades',
                'Avaliação física',
              ]}
              link="#contato"
            />

            <CardPlano
              titulo="VIP"
              preco="R$ 179"
              beneficios={[
                'Todas as modalidades',
                'Personal trainer',
                'Acompanhamento completo',
              ]}
              link="#contato"
            />
          </div>
        </section>

        <section id="sobre" className="secao-teste">
          <h2>Sobre</h2>
          <p>Esta é uma área de teste para os componentes reutilizáveis do projeto.</p>
        </section>

        <section id="contato" className="secao-teste">
          <Contato />
        </section>
      </main>

      <Footer />
    </>
  )
}

export default App
