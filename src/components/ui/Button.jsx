// Botão reutilizável. A prop "variante" escolhe a cor (ternário/objeto, como na aula 03).
const estilos = {
  primario: 'bg-brand-600 text-white hover:bg-brand-700',
  secundario: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50',
  perigo: 'bg-red-600 text-white hover:bg-red-700',
  fantasma: 'text-gray-600 hover:bg-gray-100',
}

function Button({ children, variante = 'primario', type = 'button', className = '', ...resto }) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${estilos[variante]} ${className}`}
      {...resto}
    >
      {children}
    </button>
  )
}

export default Button
