// Botão reutilizável. A prop "variante" escolhe a cor (ternário/objeto, como na aula 03).
// Cores sólidas (sem gradiente), alvo de toque ≥44px no celular e transição curta.
const estilos = {
  primario: 'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800',
  secundario: 'border border-gray-300 bg-white text-gray-800 hover:bg-gray-100 active:bg-gray-200',
  perigo: 'bg-red-700 text-white hover:bg-red-800 active:bg-red-900',
  fantasma: 'text-gray-600 hover:bg-gray-100 active:bg-gray-200',
}

function Button({ children, variante = 'primario', type = 'button', className = '', ...resto }) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-10 ${estilos[variante]} ${className}`}
      {...resto}
    >
      {children}
    </button>
  )
}

export default Button
