import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useEventos, useExcluirEvento } from '../hooks/useEventos'
import EventoCard from '../components/eventos/EventoCard'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Loading from '../components/ui/Loading'
import ErrorMessage from '../components/ui/ErrorMessage'
import EmptyState from '../components/ui/EmptyState'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import { STATUS_EVENTO } from '../lib/constantes'

// Fluxo dos dados: Página -> hook (useEventos) -> service -> Supabase -> RLS -> renderiza.
function Eventos() {
  const { user } = useAuth()
  const { data: eventos, isLoading, isError, refetch } = useEventos(user.id)
  const excluir = useExcluirEvento()

  // States dos filtros e do evento que o usuário quer excluir.
  const [busca, setBusca] = useState('')
  const [status, setStatus] = useState('todos')
  const [eventoParaExcluir, setEventoParaExcluir] = useState(null)

  function confirmarExclusao() {
    excluir.mutate(eventoParaExcluir.id_evento, {
      onSuccess: () => setEventoParaExcluir(null),
    })
  }

  // Cabeçalho comum a todos os estados da tela.
  const cabecalho = (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-3xl font-bold">Meus eventos</h1>
      <Link
        to="/eventos/novo"
        className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
      >
        <Plus className="h-4 w-4" /> Novo evento
      </Link>
    </div>
  )

  if (isLoading) return <section>{cabecalho}<Loading texto="Carregando eventos..." /></section>
  if (isError) return <section>{cabecalho}<ErrorMessage onTentarDeNovo={refetch} /></section>

  // filter() (aula 03): a lista exibida é calculada a partir da lista completa + filtros.
  const eventosExibidos = eventos.filter(
    (e) =>
      e.nome.toLowerCase().includes(busca.toLowerCase()) &&
      (status === 'todos' || e.status === status),
  )

  return (
    <section>
      {cabecalho}

      {/* Estado vazio 1: usuário ainda não tem nenhum evento */}
      {eventos.length === 0 ? (
        <EmptyState titulo="Você ainda não tem eventos" descricao="Crie o primeiro para começar a organizar.">
          <Link to="/eventos/novo" className="font-semibold text-brand-600 hover:underline">
            Criar evento
          </Link>
        </EmptyState>
      ) : (
        <>
          <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_200px]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-10 h-4 w-4 text-gray-400" />
              <Input
                label="Buscar por nome"
                name="busca"
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
                placeholder="Ex.: aniversário"
                style={{ paddingLeft: '2.25rem' }}
              />
            </div>
            <Select label="Status" name="status" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="todos">Todos</option>
              {STATUS_EVENTO.map((s) => (
                <option key={s.valor} value={s.valor}>
                  {s.rotulo}
                </option>
              ))}
            </Select>
          </div>

          {/* Estado vazio 2: os filtros não encontraram nada */}
          {eventosExibidos.length === 0 ? (
            <EmptyState titulo="Nenhum evento encontrado" descricao="Tente mudar a busca ou o filtro." />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {eventosExibidos.map((evento) => (
                <EventoCard key={evento.id_evento} evento={evento} onExcluir={setEventoParaExcluir} />
              ))}
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        aberto={!!eventoParaExcluir}
        titulo="Excluir evento"
        mensagem={`Tem certeza que deseja excluir "${eventoParaExcluir?.nome}"? Os convidados e despesas dele também serão apagados.`}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setEventoParaExcluir(null)}
        carregando={excluir.isPending}
      />
    </section>
  )
}

export default Eventos
