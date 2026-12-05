import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  listarDespesas,
  criarDespesa,
  atualizarDespesa,
  excluirDespesa,
} from '../services/despesasService'
import { mensagemDeErro } from '../lib/erros'

export function useDespesas(idEvento) {
  return useQuery({
    queryKey: ['despesas', idEvento],
    queryFn: () => listarDespesas(idEvento),
  })
}

function useInvalidarDespesas() {
  const queryClient = useQueryClient()
  return () => {
    queryClient.invalidateQueries({ queryKey: ['despesas'] })
    queryClient.invalidateQueries({ queryKey: ['eventos'] }) // o dashboard soma as despesas
  }
}

export function useCriarDespesa() {
  const invalidar = useInvalidarDespesas()
  return useMutation({
    mutationFn: criarDespesa,
    onSuccess: () => {
      invalidar()
      toast.success('Despesa adicionada!')
    },
    onError: (erro) => toast.error(mensagemDeErro(erro, 'Não foi possível adicionar a despesa.')),
  })
}

export function useAtualizarDespesa() {
  const invalidar = useInvalidarDespesas()
  return useMutation({
    mutationFn: ({ id, dados }) => atualizarDespesa(id, dados),
    onSuccess: () => {
      invalidar()
      toast.success('Despesa atualizada!')
    },
    onError: (erro) => toast.error(mensagemDeErro(erro, 'Não foi possível atualizar a despesa.')),
  })
}

export function useExcluirDespesa() {
  const invalidar = useInvalidarDespesas()
  return useMutation({
    mutationFn: excluirDespesa,
    onSuccess: () => {
      invalidar()
      toast.success('Despesa removida.')
    },
    onError: (erro) => toast.error(mensagemDeErro(erro, 'Não foi possível remover a despesa.')),
  })
}
