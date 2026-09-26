import { useState } from 'react'
import './DashboardAluno.css'

const treinos = [
  { dia: 'SEG', nome: 'Peito e tríceps', horario: '18:00', status: 'Concluído' },
  { dia: 'QUA', nome: 'Costas e bíceps', horario: '18:00', status: 'Hoje' },
  { dia: 'SEX', nome: 'Pernas e core', horario: '17:30', status: 'Próximo' },
]

export default function DashboardAluno({ onSair }) {
  const [secao, setSecao] = useState('Visão geral')
  const [modoClaro, setModoClaro] = useState(false)

  return (
    <main className={`dashboard-aluno ${modoClaro ? 'modo-claro' : ''}`}>
      <aside className="aluno-sidebar">
        <div className="aluno-logo">SPARTA<span>.</span></div>

        <div className="aluno-perfil">
          <div className="aluno-avatar">JS</div>
          <div>
            <strong>João Silva</strong>
            <small>Aluno Premium</small>
          </div>
        </div>

        <p className="aluno-menu-titulo">MENU PRINCIPAL</p>

        {['Visão geral', 'Meus treinos', 'Meu plano', 'Minha evolução'].map((item) => (
          <button
            className={`aluno-menu-item ${secao === item ? 'ativo' : ''}`}
            key={item}
            type="button"
            onClick={() => setSecao(item)}
          >
            {item}
          </button>
        ))}

        <div className="aluno-dica">
          <strong>Consistência vence.</strong>
          <p>Você já treinou 8 vezes este mês. Continue assim!</p>
          <div className="aluno-barra-progresso"><span /></div>
          <small>8 de 12 treinos</small>
        </div>

        <button
  className="sair-button"
  type="button"
  onClick={onSair}
>
  Sair
</button>


      </aside>

      <section className="aluno-conteudo">
        <header className="aluno-topo">
          <span>Área do aluno / <strong>{secao}</strong></span>
          <button
            className="aluno-tema"
            type="button"
            title="Alternar tema claro e escuro"
            aria-label="Alternar tema claro e escuro"
            onClick={() => setModoClaro((atual) => !atual)}
          >
            {modoClaro ? '🌙' : '☀️'}
          </button>
        </header>

        {secao === 'Visão geral' && (
          <div className="aluno-pagina">
            <div className="aluno-boas-vindas">
              <div>
                <small>SÁBADO, 26 DE SETEMBRO DE 2026</small>
                <h1>Olá, João — bora treinar?</h1>
                <p>Um passo de cada vez. Você está no caminho certo.</p>
              </div>
              <button type="button" onClick={() => setSecao('Meus treinos')}>
                Ver meus treinos
              </button>
            </div>

            <section className="aluno-destaque">
              <small>PRÓXIMA AULA</small>
              <h2>Seu próximo treino  
<span> começa hoje.</span></h2>
              <p>Costas e bíceps · Treino B</p>
              <strong>Hoje, às 18h · 60 min</strong>
            </section>

            <div className="aluno-cards">
              <section className="aluno-card">
                <small>SEU PLANO</small>
                <h2>Premium <span className="aluno-status">Ativo</span></h2>
                <p>Próximo vencimento</p>
                <strong>10 de outubro, 2026</strong>
                <button type="button" onClick={() => setSecao('Meu plano')}>
                  Ver meu plano →
                </button>
              </section>

              <section className="aluno-card">
                <small>SUA EVOLUÇÃO</small>
                <h2>Ritmo constante</h2>
                <strong className="aluno-numero">8 <span>/ 12</span></strong>
                <p>Treinos concluídos neste mês</p>
                <div className="aluno-barra-progresso"><span /></div>
              </section>
            </div>

            <section className="aluno-card aluno-lista">
              <small>ROTINA DA SEMANA</small>
              <h2>Seus próximos treinos</h2>
              {treinos.map((treino) => (
                <div className="aluno-treino" key={treino.dia}>
                  <b>{treino.dia}</b>
                  <strong>{treino.nome}</strong>
                  <span>{treino.horario}</span>
                  <small>{treino.status}</small>
                </div>
              ))}
            </section>
          </div>
        )}

        {secao === 'Meus treinos' && (
          <div className="aluno-pagina">
            <small>SUA ROTINA</small>
            <h1>Meus treinos</h1>
            <p>Organize sua semana e acompanhe cada sessão.</p>
            <section className="aluno-card aluno-lista">
              {treinos.map((treino) => (
                <div className="aluno-treino" key={treino.dia}>
                  <b>{treino.dia}</b>
                  <strong>{treino.nome}</strong>
                  <span>{treino.horario}</span>
                  <small>{treino.status}</small>
                </div>
              ))}
            </section>
          </div>
        )}

       {secao === 'Meu plano' && (
  <div className="aluno-pagina">
    <small>SEU PLANO</small>
    <h1>Plano Premium</h1>
    <p>Acesso completo à academia e às aulas coletivas.</p>

    <section className="aluno-card aluno-renovacao">
      <h2>
        Premium <span className="aluno-status">Ativo</span>
      </h2>

      <p>Próximo vencimento</p>
      <strong>10 de outubro, 2026</strong>

      <button
        className="aluno-botao-renovar"
        type="button"
        onClick={() =>
          window.alert('Para concluir a renovação, fale com a recepção da academia.')
        }
      >
        Renovar plano
      </button>

      <small className="aluno-aviso-renovacao">
        Renove antes do vencimento para manter seus benefícios.
      </small>
    </section>
  </div>
)}


        {secao === 'Minha evolução' && (
          <div className="aluno-pagina">
            <small>SEU PROGRESSO</small>
            <h1>Consistência em primeiro lugar.</h1>
            <p>Você concluiu 8 de 12 treinos neste mês.</p>
            <section className="aluno-card">
              <div className="aluno-barra-progresso"><span /></div>
              <p>Meta mensal: 67%</p>
            </section>
          </div>
        )}
      </section>
    </main>
  )
}
