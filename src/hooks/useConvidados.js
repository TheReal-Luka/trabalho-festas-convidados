import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  listarConvidados,
  criarConvidado,
  atualizarConvidado,
  excluirConvidado,
} from '../services/convidadosService'
import { mensagemDeErro } from '../lib/erros'

// A chave inclui o id do evento: cada evento tem sua própria lista em cache.
export function useConvidados(idEvento) {
  return useQuery({
    queryKey: ['convidados', idEvento],
    queryFn: () => listarConvidados(idEvento),
  })
}

// Depois de qualquer mudança, invalidamos os convidados (esta aba) e os eventos
// (o card do evento mostra "X confirmados", que também precisa atualizar).
function useInvalidarConvidados() {
  const queryClient = useQueryClient()
  return () => {
    queryClient.invalidateQueries({ queryKey: ['convidados'] })
    queryClient.invalidateQueries({ queryKey: ['eventos'] })
  }
}

export function useCriarConvidado() {
  const invalidar = useInvalidarConvidados()
  return useMutation({
    mutationFn: criarConvidado,
    onSuccess: () => {
      invalidar()
      toast.success('Convidado adicionado!')
    },
    onError: (erro) => toast.error(mensagemDeErro(erro, 'Não foi possível adicionar o convidado.')),
  })
}

export function useAtualizarConvidado() {
  const invalidar = useInvalidarConvidados()
  return useMutation({
    mutationFn: ({ id, dados }) => atualizarConvidado(id, dados),
    onSuccess: () => {
      invalidar()
      toast.success('Convidado atualizado!')
    },
    onError: (erro) => toast.error(mensagemDeErro(erro, 'Não foi possível atualizar o convidado.')),
  })
}

export function useExcluirConvidado() {
  const invalidar = useInvalidarConvidados()
  return useMutation({
    mutationFn: excluirConvidado,
    onSuccess: () => {
      invalidar()
      toast.success('Convidado removido.')
    },
    onError: (erro) => toast.error(mensagemDeErro(erro, 'Não foi possível remover o convidado.')),
  })
}
