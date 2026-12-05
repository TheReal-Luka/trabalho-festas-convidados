import { useQuery } from '@tanstack/react-query'
import { buscarMeuPerfil } from '../services/perfisService'

// Hook = liga o service ao TanStack Query (cache, loading e erro prontos).
export function useMeuPerfil(userId) {
  return useQuery({
    queryKey: ['perfil', userId],
    queryFn: () => buscarMeuPerfil(userId),
    enabled: !!userId, // só consulta quando existe usuário logado
  })
}
