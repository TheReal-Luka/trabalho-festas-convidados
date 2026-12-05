import { Inbox } from 'lucide-react'

// Mostrado quando a lista está vazia. "children" pode ter um botão de ação.
function EmptyState({ titulo, descricao, children }) {
  return (
    <div className="animate-fade-in rounded-2xl border-2 border-dashed border-gray-300 px-6 py-12 text-center">
      <Inbox className="mx-auto h-8 w-8 text-gray-400" aria-hidden="true" />
      <p className="mt-3 font-display text-lg font-bold text-gray-900">{titulo}</p>
      {descricao && <p className="mx-auto mt-1 max-w-sm text-sm text-gray-500">{descricao}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}

export default EmptyState
