import { Loader2 } from 'lucide-react'

// Spinner de carregamento. "tela" ocupa a tela toda (usado ao checar o login).
function Loading({ texto = 'Carregando...', tela = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 text-brand-600 ${
        tela ? 'min-h-screen' : 'py-12'
      }`}
    >
      <Loader2 className="h-8 w-8 animate-spin" />
      <p className="text-sm text-gray-500">{texto}</p>
    </div>
  )
}

export default Loading
