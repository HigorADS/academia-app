import "./CardPlano.css";

function CardPlano({
  titulo,
  preco,
  beneficios = [],
  destaque = false,
  textoBotao = "Escolher plano",
  link = "#contato",
}) {
  return (
    <article className={`card-plano ${destaque ? "card-plano--destaque" : ""}`}>
      {destaque && (
        <span className="card-plano__selo">
          Mais popular
        </span>
      )}

      <div className="card-plano__conteudo">
        <h3 className="card-plano__titulo">{titulo}</h3>

        <p className="card-plano__preco">
          {preco}
          <span>/mês</span>
        </p>

        <ul className="card-plano__beneficios">
          {beneficios.map((beneficio, index) => (
            <li key={index}>{beneficio}</li>
          ))}
        </ul>

        <a className="card-plano__botao" href={link}>
          {textoBotao}
        </a>
      </div>
    </article>
  );
}

export default CardPlano;
