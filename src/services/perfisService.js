import { supabase } from '../lib/supabaseClient'

// Services = funções que falam com o Supabase. Não têm React aqui, só consulta.
// Se o Supabase devolver erro, lançamos (throw) para o TanStack Query tratar (isError).

// Lista todos os perfis. Só o admin recebe todos (RLS); o usuário comum receberia só o dele.
export async function listarPerfis() {
  const { data, error } = await supabase
    .from('perfis')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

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
