import "./Button2.css";

function Button2({ children = "Conheça a academia", href = "#sobre" }) {
  return (
    <a className="button-secondary" href={href}>
      {children}
    </a>
  );
}

export default Button2;
