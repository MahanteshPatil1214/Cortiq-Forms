export default function ProgressBar({ value = 0, max = 100, label }) {
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0
  const rounded = Math.round(percent)

  return (
    <div className="w-full">
      {label && (
        <div className="mb-2 flex items-center justify-between text-sm font-medium text-muted">
          <span>{label}</span>
          <span>{rounded}%</span>
        </div>
      )}
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-accent-soft"
        role="progressbar"
        aria-valuenow={rounded}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progress"}
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-200 ease-out motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
