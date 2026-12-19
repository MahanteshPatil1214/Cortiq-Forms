export default function Card({ className = "", children, ...props }) {
  return (
    <section
      className={`rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6 ${className}`}
      {...props}
    >
      {children}
    </section>
  )
}
