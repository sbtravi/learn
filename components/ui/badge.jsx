const variants = {
  default: "badge-default",
  secondary: "badge-default",
  success: "badge-success",
  warning: "badge-warning",
  destructive: "badge-destructive",
};

export function Badge({ variant = "default", className = "", ...props }) {
  return (
    <span
      className={`badge ${variants[variant] || variants.default} ${className}`.trim()}
      {...props}
    />
  );
}
