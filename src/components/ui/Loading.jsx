import { Loader2 } from 'lucide-react'

// Spinner de carregamento. "tela" ocupa a tela toda (usado ao checar o login).
function Loading({ texto = 'Carregando...', tela = false }) {
  return (
    <div
      role="status"
      className={`flex flex-col items-center justify-center gap-3 ${tela ? 'min-h-screen' : 'py-16'}`}
    >
      <Loader2 className="h-7 w-7 animate-spin text-brand-600" aria-hidden="true" />
      <p className="text-sm text-gray-500">{texto}</p>
    </div>
  )
}

export default Loading
