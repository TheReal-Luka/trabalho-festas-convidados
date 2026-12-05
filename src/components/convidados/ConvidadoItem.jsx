import { CheckCircle2, Circle, Pencil, Trash2 } from 'lucide-react'

// Uma linha da lista. Os botões de ação só aparecem se "podeEditar" for true (dono do evento).
function ConvidadoItem({ convidado, podeEditar, onAlternarConfirmado, onEditar, onExcluir }) {
  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <div className="flex min-w-0 items-center gap-3">
        {/* Confirmar com um clique: o ícone muda conforme o valor (ternário) */}
        <button
          onClick={() => onAlternarConfirmado(convidado)}
          disabled={!podeEditar}
          aria-label={convidado.confirmado ? 'Desmarcar presença' : 'Confirmar presença'}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-150 enabled:hover:bg-gray-100 disabled:cursor-default sm:size-10"
        >
          {convidado.confirmado ? (
            <CheckCircle2 className="h-6 w-6 text-green-600" />
          ) : (
            <Circle className="h-6 w-6 text-gray-400" />
          )}
        </button>
        <div className="min-w-0">
          <p className="truncate font-semibold">{convidado.nome}</p>
          {convidado.email && <p className="truncate text-sm text-gray-500">{convidado.email}</p>}
        </div>
      </div>

      {podeEditar && (
        <div className="flex shrink-0 gap-1">
          <button
            onClick={() => onEditar(convidado)}
            className="inline-flex size-11 items-center justify-center rounded-xl text-gray-500 transition-colors duration-150 hover:bg-gray-100 sm:size-10"
            aria-label="Editar convidado"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onExcluir(convidado)}
            className="inline-flex size-11 items-center justify-center rounded-xl text-red-700 transition-colors duration-150 hover:bg-red-50 sm:size-10"
            aria-label="Remover convidado"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}
    </li>
  )
}

export default ConvidadoItem
