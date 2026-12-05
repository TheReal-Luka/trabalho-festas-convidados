// Superfície base. Borda suave + sombra tingida. Não aninhamos Card dentro de Card.
function Card({ children, className = '' }) {
  return (
    <div className={`rounded-2xl border border-gray-200 bg-white p-5 shadow-card ${className}`}>
      {children}
    </div>
  )
}

export default Card
