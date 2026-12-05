import { Pencil, Trash2 } from 'lucide-react'
import Badge from '../ui/Badge'
import { formatarData, formatarMoeda } from '../../lib/formatadores'

function DespesaItem({ despesa, podeEditar, onEditar, onExcluir }) {
  // Categoria desativada vem null por causa do RLS (usuário só lê as ativas).
  const nomeCategoria = despesa.categorias_despesas?.nome ?? 'Categoria inativa'

  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="truncate font-semibold">{despesa.descricao}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Badge className="bg-brand-100 text-brand-700">{nomeCategoria}</Badge>
          <span>{formatarData(despesa.data_despesa)}</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className="tabular font-bold">{formatarMoeda(despesa.valor)}</span>
        {podeEditar && (
          <>
            <button
              onClick={() => onEditar(despesa)}
              className="inline-flex size-11 items-center justify-center rounded-xl text-gray-500 transition-colors duration-150 hover:bg-gray-100 sm:size-10"
              aria-label="Editar despesa"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={() => onExcluir(despesa)}
              className="inline-flex size-11 items-center justify-center rounded-xl text-red-700 transition-colors duration-150 hover:bg-red-50 sm:size-10"
              aria-label="Remover despesa"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default DespesaItem
