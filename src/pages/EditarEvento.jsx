import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useEvento, useAtualizarEvento } from '../hooks/useEventos'
import EventoForm from '../components/eventos/EventoForm'
import Loading from '../components/ui/Loading'
import ErrorMessage from '../components/ui/ErrorMessage'
import EmptyState from '../components/ui/EmptyState'

function EditarEvento() {
  const { id } = useParams() // useParams: lê o ":id" da URL /eventos/:id/editar
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: evento, isLoading, isError, refetch } = useEvento(id)
  const atualizar = useAtualizarEvento()

  if (isLoading) return <Loading texto="Carregando evento..." />
  if (isError) return <ErrorMessage onTentarDeNovo={refetch} />

  if (!evento) {
    return <EmptyState titulo="Evento não encontrado" descricao="Ele não existe ou você não tem acesso." />
  }

  // Renderização condicional por perfil: o admin enxerga eventos alheios, mas não os edita.
  // (Mesmo que esta tela fosse burlada, o RLS recusaria o update.)
  if (evento.user_id !== user.id) {
    return (
      <EmptyState titulo="Você só pode editar os seus próprios eventos">
        <Link to={`/eventos/${id}`} className="font-semibold text-brand-600 hover:underline">
          Voltar ao evento
        </Link>
      </EmptyState>
    )
  }

  function handleSalvar(dados) {
    atualizar.mutate(
      { id: evento.id_evento, dados },
      { onSuccess: () => navigate(`/eventos/${evento.id_evento}`) },
    )
  }

  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold">Editar evento</h1>
      <EventoForm
        valoresIniciais={evento}
        onSalvar={handleSalvar}
        enviando={atualizar.isPending}
        textoBotao="Salvar alterações"
      />
    </section>
  )
}

export default EditarEvento
