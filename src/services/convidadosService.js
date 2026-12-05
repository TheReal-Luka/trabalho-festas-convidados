import { supabase } from '../lib/supabaseClient'

export async function listarConvidados(idEvento) {
  const { data, error } = await supabase
    .from('convidados')
    .select('*')
    .eq('id_evento', idEvento)
    .order('nome', { ascending: true })

  if (error) throw error
  return data
}

// Se passar da capacidade, o TRIGGER do banco recusa e o erro vem em português.
export async function criarConvidado(dados) {
  const { data, error } = await supabase.from('convidados').insert(dados).select().single()
  if (error) throw error
  return data
}

// Como no evento: o RLS bloqueia sem erro, então conferimos se a linha voltou.
export async function atualizarConvidado(id, dados) {
  const { data, error } = await supabase
    .from('convidados')
    .update(dados)
    .eq('id_convidado', id)
    .select()
    .maybeSingle()

  if (error) throw error
  if (!data) throw new Error('Sem permissão para alterar este convidado.')
  return data
}

export async function excluirConvidado(id) {
  const { data, error } = await supabase
    .from('convidados')
    .delete()
    .eq('id_convidado', id)
    .select()

  if (error) throw error
  if (data.length === 0) throw new Error('Sem permissão para excluir este convidado.')
}
