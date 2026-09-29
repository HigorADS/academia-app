import './CardPlano.css'

function CardPlano({
  titulo,
  preco,
  periodo = 'por mês',
  beneficios = [],
  destaque = false,
  textoBotao = 'Escolher plano',
  link = '#contato',
  onChoose,
}) {
  function escolherPlano(event) {
    if (onChoose) {
      event.preventDefault()
      onChoose({ titulo, preco, periodo })
    }
  }

  return (
    <article className={`card-plano ${destaque ? 'card-plano--destaque' : ''}`}>
      {destaque && <span className="card-plano__selo">Mais popular</span>}
      <div className="card-plano__conteudo">
        <h2 className="card-plano__titulo">{titulo}</h2>
        <div className="card-plano__preco-wrap">
          <p className="card-plano__preco">{preco}</p>
          <span className="card-plano__periodo">{periodo}</span>
        </div>
        <ul className="card-plano__beneficios">
          {beneficios.map((beneficio) => (
            <li key={beneficio}>{beneficio}</li>
          ))}
        </ul>
        <a className="card-plano__botao" href={link} onClick={escolherPlano}>
          {textoBotao}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

export default CardPlano
