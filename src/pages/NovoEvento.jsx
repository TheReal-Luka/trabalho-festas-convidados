import { useNavigate } from 'react-router-dom'
import { useCriarEvento } from '../hooks/useEventos'
import EventoForm from '../components/eventos/EventoForm'

function NovoEvento() {
  const navigate = useNavigate()
  const criar = useCriarEvento()

  // useNavigate (aula 05): depois de criar, vai para a página do evento novo.
  function handleSalvar(dados) {
    criar.mutate(dados, {
      onSuccess: (evento) => navigate(`/eventos/${evento.id_evento}`),
    })
  }

  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Novo evento</h1>
      <EventoForm onSalvar={handleSalvar} enviando={criar.isPending} textoBotao="Criar evento" />
    </section>
  )
}

export default NovoEvento
