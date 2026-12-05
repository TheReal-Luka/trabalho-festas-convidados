import { Link } from 'react-router-dom'
import { useEventosComTotais } from '../../hooks/useEventos'
import { useListaPerfis } from '../../hooks/usePerfis'
import StatusBadge from '../../components/eventos/StatusBadge'
import Card from '../../components/ui/Card'
import Loading from '../../components/ui/Loading'
import ErrorMessage from '../../components/ui/ErrorMessage'
import EmptyState from '../../components/ui/EmptyState'
import { formatarData, formatarMoeda, totaisDoEvento } from '../../lib/formatadores'

function AdminEventos() {
  const eventosQuery = useEventosComTotais()
  const perfisQuery = useListaPerfis()

  if (eventosQuery.isLoading || perfisQuery.isLoading) return <Loading texto="Carregando eventos..." />
  if (eventosQuery.isError || perfisQuery.isError) {
    return (
      <ErrorMessage
        onTentarDeNovo={() => {
          eventosQuery.refetch()
          perfisQuery.refetch()
        }}
      />
    )
  }

  const eventos = eventosQuery.data
  if (eventos.length === 0) {
    return <EmptyState titulo="Nenhum evento cadastrado" descricao="Os eventos dos usuários aparecerão aqui." />
  }

  // eventos.user_id aponta para auth.users, então buscamos os nomes na lista de perfis
  // e montamos um "dicionário" { user_id: nome } para consultar rápido.
  const nomes = {}
  perfisQuery.data.forEach((p) => {
    nomes[p.user_id] = p.nome
  })

  return (
    <Card className="overflow-x-auto p-0">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-gray-100 bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-semibold">Dono</th>
            <th className="px-4 py-3 font-semibold">Evento</th>
            <th className="px-4 py-3 font-semibold">Data</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold">Confirmados</th>
            <th className="px-4 py-3 text-right font-semibold">Gasto</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {eventos.map((evento) => {
            const { confirmados, gasto } = totaisDoEvento(evento)
            return (
              <tr key={evento.id_evento} className="hover:bg-gray-50">
                <td className="px-4 py-3">{nomes[evento.user_id] ?? '—'}</td>
                <td className="px-4 py-3">
                  {/* Abre o detalhe; para eventos alheios ele aparece em modo somente leitura */}
                  <Link to={`/eventos/${evento.id_evento}`} className="font-semibold text-brand-600 hover:underline">
                    {evento.nome}
                  </Link>
                </td>
                <td className="px-4 py-3">{formatarData(evento.data_evento)}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={evento.status} />
                </td>
                <td className="px-4 py-3">
                  {confirmados} / {evento.capacidade}
                </td>
                <td className="px-4 py-3 text-right font-semibold">{formatarMoeda(gasto)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </Card>
  )
}

export default AdminEventos
