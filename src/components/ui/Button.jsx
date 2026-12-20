const variants = {
  primary:
    "bg-ink text-white hover:bg-black",
  cta:
    "bg-ink text-white hover:bg-black",
  secondary:
    "border border-line bg-surface text-ink hover:border-ink hover:bg-accent-soft",
  ghost:
    "text-ink hover:bg-accent-soft",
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
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
