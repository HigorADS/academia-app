import './CardPlano.css'

function CardPlano({ titulo, preco, periodo, beneficios = [], destaque = false, onChoose }) {
  function escolherPlano() {
    onChoose?.(`Interesse registrado no ${titulo}. Vamos falar com você!`)
  }

  return (
    <article className={`card-plano ${destaque ? 'card-plano--destaque' : ''}`}>
      {destaque && <span className="card-plano__selo">Mais popular</span>}
      <div className="card-plano__topline"><span>SPARTA / 0{destaque ? '2' : titulo === 'Plano Básico' ? '1' : '3'}</span><span>Plano</span></div>
      <div className="card-plano__conteudo">
        <h3 className="card-plano__titulo">{titulo}</h3>
        <p className="card-plano__preco">{preco}<span>{periodo}</span></p>
        <ul className="card-plano__beneficios">
          {beneficios.map((beneficio) => <li key={beneficio}>{beneficio}</li>)}
        </ul>
        <button className="card-plano__botao" type="button" onClick={escolherPlano}>Tenho interesse <span aria-hidden="true">→</span></button>
      </div>
    </article>
  )
}

export default CardPlano
