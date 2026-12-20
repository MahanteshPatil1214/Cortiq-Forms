const variants = {
  primary:
    "bg-accent text-white shadow-soft hover:bg-accent-strong hover:shadow-lift",
  cta:
    "bg-accent text-white shadow-soft hover:bg-accent-strong hover:shadow-lift",
  secondary:
    "border border-line bg-surface text-fg hover:border-accent hover:bg-accent-soft",
  ghost:
    "text-fg hover:bg-accent-soft",
}

export default function Button({
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
