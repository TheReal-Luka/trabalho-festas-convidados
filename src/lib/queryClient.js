import { QueryClient } from '@tanstack/react-query'

// Configuração do TanStack Query (na aula 06 o QueryClient era criado direto no main.jsx;
// aqui ele fica num arquivo próprio só para organizar).
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // tenta de novo 1 vez antes de mostrar erro
      refetchOnWindowFocus: false, // não recarrega só por trocar de aba
    },
  },
})
