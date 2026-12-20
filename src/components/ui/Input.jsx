import { forwardRef } from "react"

const Input = forwardRef(function Input({ className = "", ...props }, ref) {
  return (
    <input
      ref={ref}
      className={`min-h-12 w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-fg placeholder:text-mut/70 transition-all duration-200 ease-out focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 motion-reduce:transition-none ${className}`}
      {...props}
    />
  )
})

export default Input
