// Funções pequenas para mostrar datas e valores em português.

// O banco devolve a data como "2026-12-05". Trocamos a ordem na mão (em vez de new Date)
// porque new Date() pode mostrar o dia anterior por causa do fuso horário.
export function formatarData(data) {
  if (!data) return ''
  return data.split('-').reverse().join('/')
}

export function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
