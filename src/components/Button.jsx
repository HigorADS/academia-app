import "./Button.css";

function Button({
  children = "Começar agora",
  variant = "primary",
  href,
  type = "button",
  className = "",
  ...props
}) {
  const variantClass = variant === "secondary" ? "button-secondary" : "button-primary";
  const classes = `button ${variantClass} ${className}`.trim();

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}

export default Button;
