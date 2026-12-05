import { supabase } from '../lib/supabaseClient'

// ---- Área admin: o RLS só deixa o admin ver as inativas e alterar categorias ----

export async function listarTodasCategorias() {
  const { data, error } = await supabase
    .from('categorias_despesas')
    .select('*')
    .order('nome', { ascending: true })

  if (error) throw error
  return data
}

export async function criarCategoria(dados) {
  const { data, error } = await supabase.from('categorias_despesas').insert(dados).select().single()
  if (error) throw error
  return data
}

// Serve para editar nome/descrição e também para ativar/desativar (dados = { ativo: false }).
export async function atualizarCategoria(id, dados) {
  const { data, error } = await supabase
    .from('categorias_despesas')
    .update(dados)
    .eq('id_categoria_despesa', id)
    .select()
    .maybeSingle()

  if (error) throw error
  if (!data) throw new Error('Sem permissão para alterar esta categoria.')
  return data
}

export async function excluirCategoria(id) {
  const { data, error } = await supabase
    .from('categorias_despesas')
    .delete()
    .eq('id_categoria_despesa', id)
    .select()

  if (error) throw error
  if (data.length === 0) throw new Error('Sem permissão para excluir esta categoria.')
}

// Categorias que podem ser escolhidas ao lançar uma despesa (só as ativas).
export async function listarCategoriasAtivas() {
  const { data, error } = await supabase
    .from('categorias_despesas')
    .select('*')
    .eq('ativo', true)
    .order('nome', { ascending: true })

  if (error) throw error
  return data
}
