import "./CardModalidade.css";

function CardModalidade({
  titulo,
  descricao,
  imagem,
  textoBotao = "Saiba mais",
  link = "#",
}) {
  return (
    <article className="card-modalidade">
      {imagem && (
        <img
          className="card-modalidade__imagem"
          src={imagem}
          alt={`Imagem da modalidade ${titulo}`}
        />
      )}

      <div className="card-modalidade__conteudo">
        <h3 className="card-modalidade__titulo">{titulo}</h3>

        <p className="card-modalidade__descricao">
          {descricao}
        </p>

        <a className="card-modalidade__botao" href={link}>
          {textoBotao}
        </a>
      </div>
    </article>
  );
}

export default CardModalidade;
