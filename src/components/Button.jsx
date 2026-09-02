import "./Button.css";

function Button({ children = "Começar agora", href = "#planos" }) {
  return (
    <a className="button-primary" href={href}>
      {children}
    </a>
  );
}

export default Button;
