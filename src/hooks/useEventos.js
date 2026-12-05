import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  listarMeusEventos,
  listarEventosComTotais,
  buscarEvento,
  criarEvento,
  atualizarEvento,
  excluirEvento,
} from '../services/eventosService'

// ---- CONSULTAS (useQuery, como na aula 06) ----

export function useEventos(userId) {
  return useQuery({
    queryKey: ['eventos', userId],
    queryFn: () => listarMeusEventos(userId),
    enabled: !!userId,
  })
}

// Sem userId = todos os eventos que o RLS permitir (admin vê todos). A chave começa com
// 'eventos', então qualquer invalidateQueries(['eventos']) também recarrega estes totais.
export function useEventosComTotais(userId) {
  return useQuery({
    queryKey: ['eventos', 'totais', userId ?? 'todos'],
    queryFn: () => listarEventosComTotais(userId),
  })
}

export function useEvento(id) {
  return useQuery({
    queryKey: ['evento', id],
    queryFn: () => buscarEvento(id),
  })
}

// ---- MUTAÇÕES (useMutation: NOVIDADE, a aula só mostrou useQuery) ----
// Depois de salvar, invalidateQueries diz ao TanStack Query: "esses dados estão velhos,
// busque de novo". É assim que a tela se atualiza sozinha.

export function useCriarEvento() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: criarEvento,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos'] })
      toast.success('Evento criado!')
    },
    onError: () => toast.error('Não foi possível criar o evento.'),
  })
}

export function useAtualizarEvento() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dados }) => atualizarEvento(id, dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos'] })
      queryClient.invalidateQueries({ queryKey: ['evento'] })
      toast.success('Evento atualizado!')
    },
    onError: (erro) => toast.error(erro.message || 'Não foi possível atualizar o evento.'),
  })
}

export function useExcluirEvento() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: excluirEvento,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos'] })
      toast.success('Evento excluído.')
    },
    onError: (erro) => toast.error(erro.message || 'Não foi possível excluir o evento.'),
  })
}
