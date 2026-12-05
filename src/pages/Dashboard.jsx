import { Link } from 'react-router-dom'
import { CalendarDays, CalendarClock, Users, Wallet } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useEventosComTotais } from '../hooks/useEventos'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import Loading from '../components/ui/Loading'
import ErrorMessage from '../components/ui/ErrorMessage'
import EmptyState from '../components/ui/EmptyState'
import StatusBadge from '../components/eventos/StatusBadge'
import { formatarData, formatarMoeda, hojeISO, totaisDoEvento } from '../lib/formatadores'

function Dashboard() {
  const { user, perfil } = useAuth()
  const { data: eventos, isLoading, isError, refetch } = useEventosComTotais(user.id)

  const titulo = <h1 className="mb-6 text-3xl font-bold">Olá, {perfil?.nome}! 🎉</h1>

  if (isLoading) return <section>{titulo}<Loading texto="Carregando resumo..." /></section>
  if (isError) return <section>{titulo}<ErrorMessage onTentarDeNovo={refetch} /></section>

  // Tudo abaixo é calculado a partir da lista de eventos (filter e reduce), sem State extra.
  const hoje = hojeISO()
  const proximos = eventos.filter(
    (e) => e.data_evento >= hoje && (e.status === 'planejado' || e.status === 'confirmado'),
  )
  const totalConfirmados = eventos.reduce((soma, e) => soma + totaisDoEvento(e).confirmados, 0)
  const totalGasto = eventos.reduce((soma, e) => soma + totaisDoEvento(e).gasto, 0)

  return (
    <section>
      {titulo}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard titulo="Total de eventos" valor={eventos.length} icone={CalendarDays} />
        <StatCard titulo="Próximos eventos" valor={proximos.length} icone={CalendarClock} descricao="Planejados ou confirmados" />
        <StatCard titulo="Convidados confirmados" valor={totalConfirmados} icone={Users} />
        <StatCard titulo="Total gasto" valor={formatarMoeda(totalGasto)} icone={Wallet} />
      </div>

      <h2 className="mb-3 mt-8 text-lg font-bold">Próximos eventos</h2>
      {proximos.length === 0 ? (
        <EmptyState titulo="Nenhum evento próximo" descricao="Crie um evento para ele aparecer aqui.">
          <Link to="/eventos/novo" className="font-semibold text-brand-600 hover:underline">
            Criar evento
          </Link>
        </EmptyState>
      ) : (
        <div className="space-y-3">
          {proximos.slice(0, 5).map((evento) => (
            <Link key={evento.id_evento} to={`/eventos/${evento.id_evento}`}>
              <Card className="flex items-center justify-between gap-3 transition-shadow duration-200 ease-out hover:shadow-lift">
                <div>
                  <p className="font-semibold">{evento.nome}</p>
                  <p className="text-sm text-gray-500">{formatarData(evento.data_evento)}</p>
                </div>
                <StatusBadge status={evento.status} />
              </Card>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export default Dashboard
