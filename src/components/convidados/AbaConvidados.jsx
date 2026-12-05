import { useState } from 'react'
import { Plus, AlertTriangle } from 'lucide-react'
import {
  useConvidados,
  useCriarConvidado,
  useAtualizarConvidado,
  useExcluirConvidado,
} from '../../hooks/useConvidados'
import ConvidadoForm from './ConvidadoForm'
import ConvidadoItem from './ConvidadoItem'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import ConfirmDialog from '../ui/ConfirmDialog'
import Loading from '../ui/Loading'
import ErrorMessage from '../ui/ErrorMessage'
import EmptyState from '../ui/EmptyState'

// Aba "Convidados" do detalhe do evento. "podeEditar" é false para o admin em evento alheio.
function AbaConvidados({ evento, podeEditar }) {
  const { data: convidados, isLoading, isError, refetch } = useConvidados(evento.id_evento)
  const criar = useCriarConvidado()
  const atualizar = useAtualizarConvidado()
  const excluir = useExcluirConvidado()

  // "formAberto" guarda: false (fechado), 'novo' ou o convidado que está sendo editado.
  const [formAberto, setFormAberto] = useState(false)
  const [convidadoParaExcluir, setConvidadoParaExcluir] = useState(null)

  if (isLoading) return <Loading texto="Carregando convidados..." />
  if (isError) return <ErrorMessage onTentarDeNovo={refetch} />

  // Valores calculados a partir da lista (sem State extra).
  const total = convidados.length
  const confirmados = convidados.filter((c) => c.confirmado).length
  const lotado = total >= evento.capacidade
  const porcentagem = Math.min(100, Math.round((total / evento.capacidade) * 100))

  function handleSalvar(dados) {
    if (formAberto === 'novo') {
      criar.mutate(
        { ...dados, id_evento: evento.id_evento },
        { onSuccess: () => setFormAberto(false) },
      )
    } else {
      atualizar.mutate(
        { id: formAberto.id_convidado, dados },
        { onSuccess: () => setFormAberto(false) },
      )
    }
  }

  function alternarConfirmado(convidado) {
    atualizar.mutate({ id: convidado.id_convidado, dados: { confirmado: !convidado.confirmado } })
  }

  function confirmarExclusao() {
    excluir.mutate(convidadoParaExcluir.id_convidado, {
      onSuccess: () => setConvidadoParaExcluir(null),
    })
  }

  return (
    <div className="space-y-4">
      {/* Contador + barra de progresso */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-semibold">
            {confirmados} confirmados de {total} / capacidade {evento.capacidade}
          </p>
          {podeEditar && (
            <Button onClick={() => setFormAberto('novo')} disabled={lotado}>
              <Plus className="h-4 w-4" /> Adicionar convidado
            </Button>
          )}
        </div>

        <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className={`h-full rounded-full transition-[width] duration-500 ease-out ${lotado ? 'bg-accent-500' : 'bg-brand-500'}`}
            style={{ width: `${porcentagem}%` }}
          />
        </div>

        {/* Aviso ao chegar na capacidade */}
        {lotado && (
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-amber-700">
            <AlertTriangle className="h-4 w-4" />
            Capacidade atingida. Aumente a capacidade do evento para adicionar mais convidados.
          </p>
        )}
      </Card>

      {total === 0 ? (
        <EmptyState titulo="Nenhum convidado ainda" descricao="Adicione a primeira pessoa à lista." />
      ) : (
        <Card>
          <ul className="divide-y divide-gray-100">
            {convidados.map((convidado) => (
              <ConvidadoItem
                key={convidado.id_convidado}
                convidado={convidado}
                podeEditar={podeEditar}
                onAlternarConfirmado={alternarConfirmado}
                onEditar={setFormAberto}
                onExcluir={setConvidadoParaExcluir}
              />
            ))}
          </ul>
        </Card>
      )}

      <Modal
        aberto={!!formAberto}
        titulo={formAberto === 'novo' ? 'Novo convidado' : 'Editar convidado'}
        onFechar={() => setFormAberto(false)}
      >
        <ConvidadoForm
          valoresIniciais={formAberto === 'novo' ? null : formAberto}
          onSalvar={handleSalvar}
          onCancelar={() => setFormAberto(false)}
          enviando={criar.isPending || atualizar.isPending}
        />
      </Modal>

      <ConfirmDialog
        aberto={!!convidadoParaExcluir}
        titulo="Remover convidado"
        mensagem={`Remover "${convidadoParaExcluir?.nome}" da lista?`}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setConvidadoParaExcluir(null)}
        carregando={excluir.isPending}
      />
    </div>
  )
}

export default AbaConvidados
