function Badge({ children, className = 'bg-gray-100 text-gray-700' }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ${className}`}>
      {children}
    </span>
  )
}

export default Badge
