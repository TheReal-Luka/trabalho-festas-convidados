import { supabase } from '../lib/supabaseClient'

// Lista os eventos DO USUÁRIO (filtramos por user_id porque o admin, pelo RLS,
// também "enxergaria" os dos outros). Traz junto a lista de convidados para contar.
export async function listarMeusEventos(userId) {
  const { data, error } = await supabase
    .from('eventos')
    .select('*, convidados(confirmado)')
    .eq('user_id', userId)
    .order('data_evento', { ascending: true })

  if (error) throw error
  return data
}

// Eventos com convidados e despesas embutidos, para somar totais (dashboard e admin).
// Com userId: só os do usuário. Sem userId: todos que o RLS deixar ver
// (para o usuário comum seria só os dele; para o admin, os de todo mundo).
export async function listarEventosComTotais(userId) {
  let consulta = supabase
    .from('eventos')
    .select('id_evento, user_id, nome, data_evento, status, capacidade, convidados(confirmado), despesas_eventos(valor)')
    .order('data_evento', { ascending: true })

  if (userId) consulta = consulta.eq('user_id', userId)

  const { data, error } = await consulta
  if (error) throw error
  return data
}

// Busca um evento pelo id. Se não existir OU o RLS esconder, volta null.
export async function buscarEvento(id) {
  if (!Number.isInteger(Number(id))) return null

  const { data, error } = await supabase
    .from('eventos')
    .select('*')
    .eq('id_evento', id)
    .maybeSingle()

  if (error) throw error
  return data
}

// user_id não é enviado: o banco preenche sozinho com auth.uid() (default da coluna).
export async function criarEvento(dados) {
  const { data, error } = await supabase.from('eventos').insert(dados).select().single()
  if (error) throw error
  return data
}

// O RLS não dá erro quando bloqueia um update: ele só "não encontra" a linha.
// Por isso pedimos a linha de volta (.select) e conferimos se algo mudou de fato.
export async function atualizarEvento(id, dados) {
  const { data, error } = await supabase
    .from('eventos')
    .update(dados)
    .eq('id_evento', id)
    .select()
    .maybeSingle()

  if (error) throw error
  if (!data) throw new Error('Sem permissão para alterar este evento.')
  return data
}

// Mesma ideia do update: confere se alguma linha foi realmente apagada.
export async function excluirEvento(id) {
  const { data, error } = await supabase
    .from('eventos')
    .delete()
    .eq('id_evento', id)
    .select()

  if (error) throw error
  if (data.length === 0) throw new Error('Sem permissão para excluir este evento.')
}
