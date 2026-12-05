import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, Users, Pencil, Trash2 } from 'lucide-react'
import Card from '../ui/Card'
import StatusBadge from './StatusBadge'
import { formatarData } from '../../lib/formatadores'

// Props (aula 03): o evento e a função onExcluir chegam do componente pai (página Eventos).
function EventoCard({ evento, onExcluir }) {
  // Valor derivado da lista, sem State extra (como o contador da aula 03).
  const confirmados = evento.convidados.filter((c) => c.confirmado).length

  return (
    <Card className="flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-bold leading-tight">{evento.nome}</h2>
        <StatusBadge status={evento.status} />
      </div>

      <ul className="mt-3 space-y-1 text-sm text-gray-600">
        <li className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-brand-500" />
          {formatarData(evento.data_evento)}
        </li>
        {/* && (aula 03): só mostra o local se ele foi preenchido */}
        {evento.local && (
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-500" />
            {evento.local}
          </li>
        )}
        <li className="flex items-center gap-2">
          <Users className="h-4 w-4 text-brand-500" />
          {confirmados} confirmados / capacidade {evento.capacidade}
        </li>
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
        <Link
          to={`/eventos/${evento.id_evento}`}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-700 underline-offset-4 hover:underline sm:min-h-10"
        >
          Ver detalhes
        </Link>
        <div className="flex gap-1">
          <Link
            to={`/eventos/${evento.id_evento}/editar`}
            className="inline-flex size-11 items-center justify-center rounded-xl text-gray-500 transition-colors duration-150 hover:bg-gray-100 sm:size-10"
            aria-label="Editar"
          >
            <Pencil className="h-4 w-4" />
          </Link>
          <button
            onClick={() => onExcluir(evento)}
            className="inline-flex size-11 items-center justify-center rounded-xl text-red-700 transition-colors duration-150 hover:bg-red-50 sm:size-10"
            aria-label="Excluir"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Card>
  )
}

export default EventoCard
