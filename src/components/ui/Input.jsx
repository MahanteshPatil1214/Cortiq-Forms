export default function Input({ className = "", ...props }) {
  return (
    <input
      className={`min-h-12 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-all duration-200 ease-out focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 motion-reduce:transition-none ${className}`}
      {...props}
    />
  )
}
