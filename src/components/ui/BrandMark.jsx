export default function BrandMark({ className = "h-7 w-7" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-ink text-white ${className}`}
      aria-hidden="true"
    >
      <span className="h-2.5 w-2.5 rounded-[3px] border-2 border-white" />
    </span>
  )
}
