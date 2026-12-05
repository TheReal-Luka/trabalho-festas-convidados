import { useQuery } from '@tanstack/react-query'
import { buscarMeuPerfil, listarPerfis } from '../services/perfisService'

// Lista de usuários (área admin).
export function useListaPerfis() {
  return useQuery({
    queryKey: ['perfis', 'lista'],
    queryFn: listarPerfis,
  })
}

// Hook = liga o service ao TanStack Query (cache, loading e erro prontos).
export function useMeuPerfil(userId) {
  return useQuery({
    queryKey: ['perfil', userId],
    queryFn: () => buscarMeuPerfil(userId),
    enabled: !!userId, // só consulta quando existe usuário logado
  })
}
