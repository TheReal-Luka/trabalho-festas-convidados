import { useState } from 'react'
import { Plus } from 'lucide-react'
import {
  useDespesas,
  useCriarDespesa,
  useAtualizarDespesa,
  useExcluirDespesa,
} from '../../hooks/useDespesas'
import DespesaForm from './DespesaForm'
import DespesaItem from './DespesaItem'
import ResumoDespesas from './ResumoDespesas'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import ConfirmDialog from '../ui/ConfirmDialog'
import Loading from '../ui/Loading'
import ErrorMessage from '../ui/ErrorMessage'
import EmptyState from '../ui/EmptyState'

// Aba "Despesas" do detalhe do evento.
function AbaDespesas({ evento, podeEditar }) {
  const { data: despesas, isLoading, isError, refetch } = useDespesas(evento.id_evento)
  const criar = useCriarDespesa()
  const atualizar = useAtualizarDespesa()
  const excluir = useExcluirDespesa()

  const [formAberto, setFormAberto] = useState(false) // false | 'novo' | despesa em edição
  const [despesaParaExcluir, setDespesaParaExcluir] = useState(null)

  if (isLoading) return <Loading texto="Carregando despesas..." />
  if (isError) return <ErrorMessage onTentarDeNovo={refetch} />

  function handleSalvar(dados) {
    if (formAberto === 'novo') {
      criar.mutate(
        { ...dados, id_evento: evento.id_evento },
        { onSuccess: () => setFormAberto(false) },
      )
    } else {
      atualizar.mutate(
        { id: formAberto.id_despesa_evento, dados },
        { onSuccess: () => setFormAberto(false) },
      )
    }
  }

  function confirmarExclusao() {
    excluir.mutate(despesaParaExcluir.id_despesa_evento, {
      onSuccess: () => setDespesaParaExcluir(null),
    })
  }

  return (
    <div className="space-y-4">
      <ResumoDespesas despesas={despesas} />

      {podeEditar && (
        <div className="flex justify-end">
          <Button onClick={() => setFormAberto('novo')}>
            <Plus className="h-4 w-4" /> Adicionar despesa
          </Button>
        </div>
      )}

      {despesas.length === 0 ? (
        <EmptyState titulo="Nenhuma despesa lançada" descricao="Registre os gastos para acompanhar o total." />
      ) : (
        <Card>
          <ul className="divide-y divide-gray-100">
            {despesas.map((despesa) => (
              <DespesaItem
                key={despesa.id_despesa_evento}
                despesa={despesa}
                podeEditar={podeEditar}
                onEditar={setFormAberto}
                onExcluir={setDespesaParaExcluir}
              />
            ))}
          </ul>
        </Card>
      )}

      <Modal
        aberto={!!formAberto}
        titulo={formAberto === 'novo' ? 'Nova despesa' : 'Editar despesa'}
        onFechar={() => setFormAberto(false)}
      >
        <DespesaForm
          valoresIniciais={formAberto === 'novo' ? null : formAberto}
          onSalvar={handleSalvar}
          onCancelar={() => setFormAberto(false)}
          enviando={criar.isPending || atualizar.isPending}
        />
      </Modal>

      <ConfirmDialog
        aberto={!!despesaParaExcluir}
        titulo="Remover despesa"
        mensagem={`Remover a despesa "${despesaParaExcluir?.descricao}"?`}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setDespesaParaExcluir(null)}
        carregando={excluir.isPending}
      />
    </div>
  )
}

export default AbaDespesas
