import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CalendarDays, MapPin, Users, Pencil, Trash2, ArrowLeft, Eye } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useEvento, useExcluirEvento } from '../hooks/useEventos'
import StatusBadge from '../components/eventos/StatusBadge'
import AbaConvidados from '../components/convidados/AbaConvidados'
import AbaDespesas from '../components/despesas/AbaDespesas'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Loading from '../components/ui/Loading'
import ErrorMessage from '../components/ui/ErrorMessage'
import EmptyState from '../components/ui/EmptyState'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import { formatarData } from '../lib/formatadores'

function EventoDetalhe() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: evento, isLoading, isError, refetch } = useEvento(id)
  const excluir = useExcluirEvento()

  // State: aba ativa e se o diálogo de exclusão está aberto.
  const [aba, setAba] = useState('convidados')
  const [confirmando, setConfirmando] = useState(false)

  if (isLoading) return <Loading texto="Carregando evento..." />
  if (isError) return <ErrorMessage onTentarDeNovo={refetch} />

  if (!evento) {
    return (
      <EmptyState titulo="Evento não encontrado" descricao="Ele não existe ou você não tem acesso.">
        <Link to="/eventos" className="font-semibold text-brand-600 hover:underline">
          Voltar para meus eventos
        </Link>
      </EmptyState>
    )
  }

  // O dono pode editar; qualquer outro (o admin) vê em modo somente leitura.
  const ehDono = evento.user_id === user.id

  function confirmarExclusao() {
    excluir.mutate(evento.id_evento, {
      onSuccess: () => navigate('/eventos'),
    })
  }

  return (
    <section>
      {/* O admin que veio da tabela volta para ela; o dono volta para a própria lista */}
      <Link to={ehDono ? '/eventos' : '/admin/eventos'} className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> Voltar
      </Link>

      {!ehDono && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
          <Eye className="h-4 w-4" /> Modo somente leitura: este evento pertence a outro usuário.
        </div>
      )}

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold">{evento.nome}</h1>
            <div className="mt-1">
              <StatusBadge status={evento.status} />
            </div>
          </div>

          {/* Botões só para o dono (renderização condicional por perfil) */}
          {ehDono && (
            <div className="flex gap-2">
              <Button variante="secundario" onClick={() => navigate(`/eventos/${evento.id_evento}/editar`)}>
                <Pencil className="h-4 w-4" /> Editar
              </Button>
              <Button variante="perigo" onClick={() => setConfirmando(true)}>
                <Trash2 className="h-4 w-4" /> Excluir
              </Button>
            </div>
          )}
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
          <li className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-brand-500" /> {formatarData(evento.data_evento)}
          </li>
          {evento.local && (
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-500" /> {evento.local}
            </li>
          )}
          <li className="flex items-center gap-2">
            <Users className="h-4 w-4 text-brand-500" /> Capacidade: {evento.capacidade}
          </li>
        </ul>
      </Card>

      {/* Abas: um State decide qual conteúdo aparece. */}
      <div className="mt-6 flex gap-2 border-b border-gray-200">
        {['convidados', 'despesas'].map((nome) => (
          <button
            key={nome}
            onClick={() => setAba(nome)}
            className={`-mb-px min-h-11 border-b-2 px-4 py-2.5 text-sm font-semibold capitalize transition-colors duration-150 ${
              aba === nome
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {nome}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {/* As abas recebem "podeEditar": só o dono altera; o admin só acompanha */}
        {aba === 'convidados' ? (
          <AbaConvidados evento={evento} podeEditar={ehDono} />
        ) : (
          <AbaDespesas evento={evento} podeEditar={ehDono} />
        )}
      </div>

      <ConfirmDialog
        aberto={confirmando}
        titulo="Excluir evento"
        mensagem={`Tem certeza que deseja excluir "${evento.nome}"? Os convidados e despesas dele também serão apagados.`}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setConfirmando(false)}
        carregando={excluir.isPending}
      />
    </section>
  )
}

export default EventoDetalhe
