import { Inbox } from 'lucide-react'

// Mostrado quando a lista está vazia. "children" pode ter um botão de ação.
function EmptyState({ titulo, descricao, children }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-gray-200 p-10 text-center">
      <Inbox className="mx-auto h-10 w-10 text-gray-300" />
      <p className="mt-2 font-semibold text-gray-700">{titulo}</p>
      {descricao && <p className="text-sm text-gray-500">{descricao}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}

export default EmptyState
