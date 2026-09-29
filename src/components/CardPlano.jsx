import './CardPlano.css'

function CardPlano({
  titulo,
  preco,
  periodo = 'por mês',
  beneficios = [],
  destaque = false,
  numero = '01',
  descricao = 'Uma base sólida para começar sua jornada com consistência.',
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
        <p className="card-plano__numero">PLANO {numero}</p>
        <h3 className="card-plano__titulo">{titulo}</h3>
        <p className="card-plano__descricao">
          {descricao}
        </p>

        <div className="card-plano__preco-wrap">
          <p className="card-plano__preco">{preco}</p>
          <span className="card-plano__periodo">{periodo}</span>
        </div>

        <div className="card-plano__divisor" />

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
