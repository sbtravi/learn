const variants = {
  default: "button-primary",
  primary: "button-primary",
  secondary: "button-secondary",
  outline: "button-outline",
  destructive: "button-danger",
  ghost: "button-ghost",
  link: "button-link",
};

const sizes = {
  default: "",
  sm: "button-sm",
  icon: "button-icon",
};

export function Button({
  as: Element = "button",
  variant = "default",
  size = "default",
  className = "",
  type = "button",
  disabled = false,
  ...props
}) {
  const isButton = Element === "button";
  const isDisabled = disabled || props["aria-disabled"] === true || props["aria-disabled"] === "true";

  return (
    <Element
      className={`button ${variants[variant] || variants.default} ${sizes[size] || ""} ${className}`.trim()}
      {...props}
      {...(isButton ? { type, disabled: isDisabled } : {})}
      {...(!isButton && isDisabled ? { "aria-disabled": true, tabIndex: -1 } : {})}
    />
  );
}
