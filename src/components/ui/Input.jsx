import { forwardRef } from "react"

const Input = forwardRef(function Input({ className = "", ...props }, ref) {
  return (
    <input
      ref={ref}
      className={`min-h-[48px] w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted transition-colors duration-150 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15 motion-reduce:transition-none ${className}`}
      {...props}
    />
  )
})

export default Input
