import { useState } from 'react'
import { Plus, Pencil, Trash2, Power } from 'lucide-react'
import {
  useTodasCategorias,
  useCriarCategoria,
  useAtualizarCategoria,
  useExcluirCategoria,
} from '../../hooks/useCategorias'
import CategoriaForm from '../../components/admin/CategoriaForm'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import Loading from '../../components/ui/Loading'
import ErrorMessage from '../../components/ui/ErrorMessage'
import EmptyState from '../../components/ui/EmptyState'

function AdminCategorias() {
  const { data: categorias, isLoading, isError, refetch } = useTodasCategorias()
  const criar = useCriarCategoria()
  const atualizar = useAtualizarCategoria()
  const excluir = useExcluirCategoria()

  const [formAberto, setFormAberto] = useState(false) // false | 'nova' | categoria em edição
  const [categoriaParaExcluir, setCategoriaParaExcluir] = useState(null)

  if (isLoading) return <Loading texto="Carregando categorias..." />
  if (isError) return <ErrorMessage onTentarDeNovo={refetch} />

  function handleSalvar(dados) {
    if (formAberto === 'nova') {
      criar.mutate({ ...dados, ativo: true }, { onSuccess: () => setFormAberto(false) })
    } else {
      atualizar.mutate(
        { id: formAberto.id_categoria_despesa, dados },
        { onSuccess: () => setFormAberto(false) },
      )
    }
  }

  // Ativar/desativar é só um update na coluna "ativo".
  function alternarAtivo(categoria) {
    atualizar.mutate({ id: categoria.id_categoria_despesa, dados: { ativo: !categoria.ativo } })
  }

  function confirmarExclusao() {
    excluir.mutate(categoriaParaExcluir.id_categoria_despesa, {
      onSuccess: () => setCategoriaParaExcluir(null),
      onError: () => setCategoriaParaExcluir(null),
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setFormAberto('nova')}>
          <Plus className="h-4 w-4" /> Nova categoria
        </Button>
      </div>

      {categorias.length === 0 ? (
        <EmptyState titulo="Nenhuma categoria cadastrada" descricao="Crie a primeira para liberar o lançamento de despesas." />
      ) : (
        <Card>
          <ul className="divide-y divide-gray-100">
            {categorias.map((categoria) => (
              <li key={categoria.id_categoria_despesa} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-semibold">
                    {categoria.nome}
                    <Badge className={categoria.ativo ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}>
                      {categoria.ativo ? 'Ativa' : 'Inativa'}
                    </Badge>
                  </p>
                  {categoria.descricao && <p className="text-sm text-gray-500">{categoria.descricao}</p>}
                </div>

                <div className="flex gap-1">
                  <Button variante="fantasma" onClick={() => alternarAtivo(categoria)} disabled={atualizar.isPending}>
                    <Power className="h-4 w-4" /> {categoria.ativo ? 'Desativar' : 'Ativar'}
                  </Button>
                  <button
                    onClick={() => setFormAberto(categoria)}
                    className="inline-flex size-11 items-center justify-center rounded-xl text-gray-500 transition-colors duration-150 hover:bg-gray-100 sm:size-10"
                    aria-label="Editar categoria"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setCategoriaParaExcluir(categoria)}
                    className="inline-flex size-11 items-center justify-center rounded-xl text-red-700 transition-colors duration-150 hover:bg-red-50 sm:size-10"
                    aria-label="Excluir categoria"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Modal
        aberto={!!formAberto}
        titulo={formAberto === 'nova' ? 'Nova categoria' : 'Editar categoria'}
        onFechar={() => setFormAberto(false)}
      >
        <CategoriaForm
          valoresIniciais={formAberto === 'nova' ? null : formAberto}
          onSalvar={handleSalvar}
          onCancelar={() => setFormAberto(false)}
          enviando={criar.isPending || atualizar.isPending}
        />
      </Modal>

      <ConfirmDialog
        aberto={!!categoriaParaExcluir}
        titulo="Excluir categoria"
        mensagem={`Excluir a categoria "${categoriaParaExcluir?.nome}"? Se ela já foi usada em despesas, o banco não permitirá: nesse caso, desative-a.`}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setCategoriaParaExcluir(null)}
        carregando={excluir.isPending}
      />
    </div>
  )
}

export default AdminCategorias
