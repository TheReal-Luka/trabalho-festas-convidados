import { supabase } from '../lib/supabaseClient'

// Traz junto o nome da categoria (JOIN feito pelo Supabase através da chave estrangeira).
// Se a categoria foi desativada, o RLS a esconde e "categorias_despesas" vem null.
export async function listarDespesas(idEvento) {
  const { data, error } = await supabase
    .from('despesas_eventos')
    .select('*, categorias_despesas(nome)')
    .eq('id_evento', idEvento)
    .order('data_despesa', { ascending: false })

  if (error) throw error
  return data
}

export async function criarDespesa(dados) {
  const { data, error } = await supabase.from('despesas_eventos').insert(dados).select().single()
  if (error) throw error
  return data
}

export async function atualizarDespesa(id, dados) {
  const { data, error } = await supabase
    .from('despesas_eventos')
    .update(dados)
    .eq('id_despesa_evento', id)
    .select()
    .maybeSingle()

  if (error) throw error
  if (!data) throw new Error('Sem permissão para alterar esta despesa.')
  return data
}

export async function excluirDespesa(id) {
  const { data, error } = await supabase
    .from('despesas_eventos')
    .delete()
    .eq('id_despesa_evento', id)
    .select()

  if (error) throw error
  if (data.length === 0) throw new Error('Sem permissão para excluir esta despesa.')
}
