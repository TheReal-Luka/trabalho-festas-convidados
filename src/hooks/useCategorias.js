import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  listarCategoriasAtivas,
  listarTodasCategorias,
  criarCategoria,
  atualizarCategoria,
  excluirCategoria,
} from '../services/categoriasService'
import { mensagemDeErro } from '../lib/erros'

export function useCategoriasAtivas() {
  return useQuery({
    queryKey: ['categorias', 'ativas'],
    queryFn: listarCategoriasAtivas,
  })
}

// Todas (ativas e inativas): usado só na área admin.
export function useTodasCategorias() {
  return useQuery({
    queryKey: ['categorias', 'todas'],
    queryFn: listarTodasCategorias,
  })
}

// Invalida tudo que começa com ['categorias'], então as duas listas se atualizam.
function useInvalidarCategorias() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: ['categorias'] })
}

export function useCriarCategoria() {
  const invalidar = useInvalidarCategorias()
  return useMutation({
    mutationFn: criarCategoria,
    onSuccess: () => {
      invalidar()
      toast.success('Categoria criada!')
    },
    onError: (erro) => toast.error(mensagemDeErro(erro, 'Não foi possível criar a categoria.')),
  })
}

export function useAtualizarCategoria() {
  const invalidar = useInvalidarCategorias()
  return useMutation({
    mutationFn: ({ id, dados }) => atualizarCategoria(id, dados),
    onSuccess: () => {
      invalidar()
      toast.success('Categoria atualizada!')
    },
    onError: (erro) => toast.error(mensagemDeErro(erro, 'Não foi possível atualizar a categoria.')),
  })
}

export function useExcluirCategoria() {
  const invalidar = useInvalidarCategorias()
  return useMutation({
    mutationFn: excluirCategoria,
    onSuccess: () => {
      invalidar()
      toast.success('Categoria excluída.')
    },
    onError: (erro) => {
      // 23503 = violação de chave estrangeira: já existem despesas usando a categoria
      // (o banco usa "on delete restrict"). Sugerimos desativar.
      if (erro?.code === '23503') {
        toast.error('Esta categoria já foi usada em despesas. Desative-a em vez de excluir.')
      } else {
        toast.error(mensagemDeErro(erro, 'Não foi possível excluir a categoria.'))
      }
    },
  })
}
