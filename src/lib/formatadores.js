// Funções pequenas para mostrar datas e valores em português.

// O banco devolve a data como "2026-12-05". Trocamos a ordem na mão (em vez de new Date)
// porque new Date() pode mostrar o dia anterior por causa do fuso horário.
export function formatarData(data) {
  if (!data) return ''
  return data.split('-').reverse().join('/')
}

// Data de hoje como "2026-12-05" (o "en-CA" já usa esse formato, no fuso local).
export function hojeISO() {
  return new Date().toLocaleDateString('en-CA')
}

// Para colunas timestamptz (ex.: created_at), que vêm como texto ISO completo.
export function formatarDataHora(dataIso) {
  return dataIso ? new Date(dataIso).toLocaleDateString('pt-BR') : ''
}

// Soma os confirmados e o gasto de um evento vindo de listarEventosComTotais.
export function totaisDoEvento(evento) {
  return {
    confirmados: evento.convidados.filter((c) => c.confirmado).length,
    gasto: evento.despesas_eventos.reduce((soma, d) => soma + Number(d.valor), 0),
  }
}

export function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
