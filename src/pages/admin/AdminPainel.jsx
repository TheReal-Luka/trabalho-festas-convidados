import { CalendarDays, Users, UserCircle, Wallet } from 'lucide-react'
import { useEventosComTotais } from '../../hooks/useEventos'
import { useListaPerfis } from '../../hooks/usePerfis'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import Loading from '../../components/ui/Loading'
import ErrorMessage from '../../components/ui/ErrorMessage'
import StatusBadge from '../../components/eventos/StatusBadge'
import { STATUS_EVENTO } from '../../lib/constantes'
import { formatarMoeda, totaisDoEvento } from '../../lib/formatadores'

function AdminPainel() {
  // Sem userId: para o admin o RLS devolve os eventos de TODOS os usuários.
  const eventosQuery = useEventosComTotais()
  const perfisQuery = useListaPerfis()

  if (eventosQuery.isLoading || perfisQuery.isLoading) return <Loading texto="Carregando painel..." />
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
  const totalConvidados = eventos.reduce((soma, e) => soma + e.convidados.length, 0)
  const totalConfirmados = eventos.reduce((soma, e) => soma + totaisDoEvento(e).confirmados, 0)
  const totalGasto = eventos.reduce((soma, e) => soma + totaisDoEvento(e).gasto, 0)

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard titulo="Eventos" valor={eventos.length} icone={CalendarDays} />
        <StatCard titulo="Usuários" valor={perfisQuery.data.length} icone={UserCircle} />
        <StatCard
          titulo="Convidados"
          valor={totalConvidados}
          icone={Users}
          descricao={`${totalConfirmados} confirmados`}
        />
        <StatCard titulo="Valor gasto" valor={formatarMoeda(totalGasto)} icone={Wallet} />
      </div>

      <h2 className="mb-3 mt-8 text-lg font-bold">Eventos por status</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATUS_EVENTO.map((s) => (
          <Card key={s.valor} className="flex items-center justify-between">
            <StatusBadge status={s.valor} />
            <span className="tabular font-display text-3xl font-bold">{eventos.filter((e) => e.status === s.valor).length}</span>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default AdminPainel
