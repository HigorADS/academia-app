import { useMemo, useState } from 'react'
import './PainelAdmin.css'

const alunosIniciais = [
  { id: 1, nome: 'João Silva', email: 'joao.silva@email.com', plano: 'Premium', status: 'Ativo', visita: 'Hoje, 08:42' },
  { id: 2, nome: 'Mariana Costa', email: 'mariana.costa@email.com', plano: 'Anual', status: 'Ativo', visita: 'Hoje, 07:18' },
  { id: 3, nome: 'Rafael Lima', email: 'rafael.lima@email.com', plano: 'Mensal', status: 'Pendente', visita: 'Ontem, 19:35' },
  { id: 4, nome: 'Ana Ferreira', email: 'ana.ferreira@email.com', plano: 'Premium', status: 'Ativo', visita: 'Ontem, 18:10' },
  { id: 5, nome: 'Pedro Gomes', email: 'pedro.gomes@email.com', plano: 'Trimestral', status: 'Ativo', visita: '25 set, 16:24' },
]

const secoes = ['Visão geral', 'Alunos', 'Planos', 'Aulas', 'Mensagens']

export default function PainelAdmin({ onSair }) {
  const [secao, setSecao] = useState('Visão geral')
  const [alunos, setAlunos] = useState(alunosIniciais)
  const [busca, setBusca] = useState('')
  const [statusFiltro, setStatusFiltro] = useState('Todos')
  const [modoClaro, setModoClaro] = useState(true)
  const [aviso, setAviso] = useState('')

  const alunosFiltrados = useMemo(() => {
    return alunos.filter((aluno) => {
      const textoBusca = `${aluno.nome} ${aluno.email} ${aluno.plano}`.toLowerCase()
      const correspondeBusca = textoBusca.includes(busca.toLowerCase())
      const correspondeStatus =
        statusFiltro === 'Todos' || aluno.status === statusFiltro

      return correspondeBusca && correspondeStatus
    })
  }, [alunos, busca, statusFiltro])

  function removerAluno(aluno) {
    const confirmar = window.confirm(
      `Tem certeza que deseja remover ${aluno.nome}?`
    )

    if (!confirmar) return

    setAlunos((lista) => lista.filter((item) => item.id !== aluno.id))
    setAviso(`${aluno.nome} foi removido da lista demonstrativa.`)
  }

  function trocarSecao(nome) {
    setSecao(nome)
    setAviso('')
  }

  return (
    <main className={`painel-admin ${modoClaro ? 'tema-claro' : 'tema-escuro'}`}>
      <aside className="admin-sidebar">
        <div className="admin-logo">SPARTA<span>.</span></div>

        <div className="admin-academia">
          <span className="admin-marca">S</span>
          <span>
            Sparta Fitness
            <small>PAINEL ADMINISTRATIVO</small>
          </span>
        </div>

        <p className="admin-label-menu">GERENCIAMENTO</p>

        <nav className="admin-menu" aria-label="Menu administrativo">
          {secoes.map((item) => (
            <button
              key={item}
              type="button"
              className={`admin-menu-item ${secao === item ? 'selecionado' : ''}`}
              onClick={() => trocarSecao(item)}
            >
              <span>{item}</span>
              {item === 'Mensagens' && <span className="admin-badge">4</span>}
            </button>
          ))}
        </nav>

        <div className="admin-perfil">
          <span className="admin-avatar-admin">CM</span>
          <span>
            XXXXXXXXXXX
            <small>Administrador</small>
          </span>
        </div>
        <button
  className="sair-button"
  type="button"
  onClick={onSair}
>
  Sair
</button>

      </aside>

      <section className="admin-principal">
        <header className="admin-cabecalho">
          <span>Sparta Fitness <b>/</b> <strong>{secao}</strong></span>
          <button
            type="button"
            className="admin-botao-tema"
            aria-label="Alternar tema claro e escuro"
            title="Alternar tema"
            onClick={() => setModoClaro((valor) => !valor)}
          >
            {modoClaro ? '🌙' : '☀️'}
          </button>
        </header>

        <div className="admin-conteudo">
          <div className="admin-titulo">
            <div>
              <p className="admin-sobretitulo">ÁREA ADMINISTRATIVA</p>
              <h1>{secao}</h1>
              <p className="admin-descricao">
                Acompanhe e gerencie as atividades da sua academia.
              </p>
            </div>

            {secao === 'Alunos' && (
              <span className="admin-total-alunos">
                {alunos.length} alunos na lista
              </span>
            )}
          </div>

          {aviso && (
            <div className="admin-aviso" role="status">
              <span>{aviso}</span>
              <button
                type="button"
                onClick={() => setAviso('')}
                aria-label="Fechar aviso"
              >
                ×
              </button>
            </div>
          )}

          {(secao === 'Visão geral' || secao === 'Alunos') && (
            <>
              {secao === 'Visão geral' && (
                <>
                  <section className="admin-indicadores">
                    <article className="admin-indicador">
                      <small>TOTAL DE ALUNOS</small>
                      <strong>{alunos.length + 243}</strong>
                      <span>+18 neste mês</span>
                    </article>
                    <article className="admin-indicador">
                      <small>PLANOS ATIVOS</small>
                      <strong>186</strong>
                      <span>75% dos alunos</span>
                    </article>
                    <article className="admin-indicador">
                      <small>AULAS CADASTRADAS</small>
                      <strong>32</strong>
                      <span>6 modalidades</span>
                    </article>
                    <article className="admin-indicador">
                      <small>MENSAGENS RECEBIDAS</small>
                      <strong>12</strong>
                      <span>4 aguardando resposta</span>
                    </article>
                  </section>

                  <section className="admin-card admin-aulas-hoje">
                    <div>
                      <p className="admin-sobretitulo">PROGRAMAÇÃO DE HOJE</p>
                      <h2>Aulas cadastradas</h2>
                    </div>
                    <p><strong>09:00</strong> Spinning — Lucas Mendes</p>
                    <p><strong>11:30</strong> Yoga — Carla Souza</p>
                    <p><strong>16:00</strong> Funcional — Diego Alves</p>
                  </section>
                </>
              )}

              <section className="admin-card admin-alunos-card">
                <div className="admin-lista-cabecalho">
                  <div>
                    <p className="admin-sobretitulo">GESTÃO DE ALUNOS</p>
                    <h2>
                      {secao === 'Alunos' ? 'Todos os alunos' : 'Alunos recentes'}
                    </h2>
                    <p className="admin-ajuda">
                      Pesquise, filtre ou remova um aluno da lista.
                    </p>
                  </div>

                  <div className="admin-filtros">
                    <input
                      type="search"
                      placeholder="Buscar aluno..."
                      aria-label="Buscar aluno"
                      value={busca}
                      onChange={(event) => setBusca(event.target.value)}
                    />
                    <select
                      aria-label="Filtrar alunos por situação"
                      value={statusFiltro}
                      onChange={(event) => setStatusFiltro(event.target.value)}
                    >
                      <option>Todos</option>
                      <option>Ativo</option>
                      <option>Pendente</option>
                    </select>
                  </div>
                </div>

                <div className="admin-tabela-scroll">
                  <table className="admin-tabela">
                    <thead>
                      <tr>
                        <th>ALUNO</th>
                        <th>PLANO</th>
                        <th>SITUAÇÃO</th>
                        <th>ÚLTIMA VISITA</th>
                        <th>AÇÕES</th>
                      </tr>
                    </thead>
                    <tbody>
                      {alunosFiltrados.map((aluno) => (
                        <tr key={aluno.id}>
                          <td>
                            <div className="admin-identidade-aluno">
                              <span className="admin-avatar-aluno">
                                {aluno.nome
                                  .split(' ')
                                  .map((parte) => parte[0])
                                  .slice(0, 2)
                                  .join('')
                                  .toUpperCase()}
                              </span>
                              <span className="admin-nome-email">
                                <strong>{aluno.nome}</strong>
                                <small>{aluno.email}</small>
                              </span>
                            </div>
                          </td>
                          <td><span className="admin-plano">{aluno.plano}</span></td>
                          <td>
                            <span className={`admin-status ${aluno.status === 'Ativo' ? 'ativo' : 'pendente'}`}>
                              {aluno.status}
                            </span>
                          </td>
                          <td>{aluno.visita}</td>
                          <td className="admin-coluna-acao">
                            <button
                              type="button"
                              className="admin-botao-remover"
                              onClick={() => removerAluno(aluno)}
                              aria-label={`Remover ${aluno.nome}`}
                            >
                              Remover
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {alunosFiltrados.length === 0 && (
                    <p className="admin-sem-alunos">
                      Nenhum aluno encontrado.
                    </p>
                  )}
                </div>
              </section>
            </>
          )}

          {secao === 'Planos' && (
            <section className="admin-card">
              <p className="admin-sobretitulo">PLANOS DISPONÍVEIS</p>
              <h2>Planos ativos na academia</h2>
              <div className="admin-planos">
                <article><h3>Premium</h3><strong>R$ 149/mês</strong><p>82 alunos</p></article>
                <article><h3>Anual</h3><strong>R$ 1.290/ano</strong><p>56 alunos</p></article>
                <article><h3>Mensal</h3><strong>R$ 99/mês</strong><p>48 alunos</p></article>
              </div>
            </section>
          )}

          {secao === 'Aulas' && (
            <section className="admin-card">
              <p className="admin-sobretitulo">PROGRAMAÇÃO</p>
              <h2>Aulas de hoje</h2>
              <div className="admin-aula-linha"><strong>09:00</strong><span>Spinning</span><small>Lucas Mendes · Sala 1</small></div>
              <div className="admin-aula-linha"><strong>11:30</strong><span>Yoga</span><small>Carla Souza · Sala 2</small></div>
              <div className="admin-aula-linha"><strong>16:00</strong><span>Funcional</span><small>Diego Alves · Sala 1</small></div>
              <div className="admin-aula-linha"><strong>18:00</strong><span>Musculação orientada</span><small>Fernanda Reis · Área principal</small></div>
            </section>
          )}

          {secao === 'Mensagens' && (
            <section className="admin-card">
              <p className="admin-sobretitulo">CAIXA DE ENTRADA</p>
              <h2>Mensagens recebidas</h2>
              <div className="admin-mensagem"><strong>Lucas Martins</strong><span>Dúvida sobre renovação do plano</span><small>Hoje, 09:42</small></div>
              <div className="admin-mensagem"><strong>Beatriz Carvalho</strong><span>Sugestão de horário para aulas de yoga</span><small>Ontem</small></div>
              <div className="admin-mensagem"><strong>Rafael Moraes</strong><span>Atualização de cadastro</span><small>Ontem</small></div>
            </section>
          )}
        </div>
      </section>
    </main>
  )
}
