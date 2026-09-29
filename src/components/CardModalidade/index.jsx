import '../CardModalidade.css'

function CardModalidade({
  titulo,
  descricao,
  horario,
  icone = '01',
  cor = 'red',
  textoBotao = 'Ver modalidade',
  link = '#contato',
  onDetails,
}) {
  function verDetalhes(event) {
    if (onDetails) {
      event.preventDefault()
      onDetails({ titulo, horario })
    }
  }

  return (
    <article className={`card-modalidade card-modalidade--${cor}`}>
      <div className="card-modalidade__topo">
        <span className="card-modalidade__icone">{icone}</span>
        <span className="card-modalidade__seta" aria-hidden="true">↗</span>
      </div>
      <div className="card-modalidade__conteudo">
        <p className="card-modalidade__categoria">MODALIDADE</p>
        <h3 className="card-modalidade__titulo">{titulo}</h3>
        <p className="card-modalidade__descricao">{descricao}</p>
        <div className="card-modalidade__horario">
          <span>HORÁRIO</span>
          <strong>{horario}</strong>
        </div>
        <a className="card-modalidade__botao" href={link} onClick={verDetalhes}>
          {textoBotao}
        </a>
      </div>
    </article>
  )
}

export default CardModalidade
