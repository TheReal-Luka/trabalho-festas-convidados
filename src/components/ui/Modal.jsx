import { useEffect } from 'react'
import { X } from 'lucide-react'

// Janela sobre a tela. Só aparece se "aberto" for true (renderização condicional).
function Modal({ aberto, titulo, onFechar, children }) {
  // useEffect (aula 04): enquanto o modal está aberto, a tecla Esc o fecha.
  // A função devolvida (return) remove o "ouvinte" quando o modal fecha: é a limpeza.
  useEffect(() => {
    if (!aberto) return

    function aoApertarTecla(event) {
      if (event.key === 'Escape') onFechar()
    }

    window.addEventListener('keydown', aoApertarTecla)
    return () => window.removeEventListener('keydown', aoApertarTecla)
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-gray-900/50 p-4 sm:items-center"
      onClick={onFechar}
    >
      {/* stopPropagation: clicar dentro da janela não deve fechá-la */}
      <div
        className="animate-modal-in max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold">{titulo}</h2>
          <button
            onClick={onFechar}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-xl text-gray-500 transition-colors duration-150 hover:bg-gray-100 sm:size-10"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
