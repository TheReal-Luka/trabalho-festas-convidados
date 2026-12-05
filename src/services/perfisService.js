import { supabase } from '../lib/supabaseClient'

// Services = funções que falam com o Supabase. Não têm React aqui, só consulta.
// Se o Supabase devolver erro, lançamos (throw) para o TanStack Query tratar (isError).

// Busca o perfil (nome e tipo) do usuário logado.
export async function buscarMeuPerfil(userId) {
  const { data, error } = await supabase
    .from('perfis')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw error
  return data
}
