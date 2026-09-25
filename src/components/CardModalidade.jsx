import './CardModalidade.css'

function CardModalidade({ titulo, descricao, horario, icone, cor, onDetails }) {
  function verDetalhes() {
    onDetails?.(`${titulo}: ${horario}. Detalhes enviados para você!`)
  }

  return (
    <article className={`card-modalidade card-modalidade--${cor}`}>
      <div className="card-modalidade__visual"><span>{icone}</span><i aria-hidden="true" /></div>
      <div className="card-modalidade__conteudo">
        <div className="card-modalidade__meta"><span>MODALIDADE</span><span>{horario}</span></div>
        <h3 className="card-modalidade__titulo">{titulo}</h3>
        <p className="card-modalidade__descricao">{descricao}</p>
        <button className="card-modalidade__botao" type="button" onClick={verDetalhes}>Ver detalhes <span aria-hidden="true">↗</span></button>
      </div>
    </article>
  )
}

export default CardModalidade
