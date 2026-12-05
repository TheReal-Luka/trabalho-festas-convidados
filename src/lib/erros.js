// Alguns erros já vêm em português (do trigger de capacidade ou dos nossos services).
// Esses mostramos como estão; os demais viram uma mensagem genérica e amigável.
export function mensagemDeErro(erro, padrao) {
  // 23505 = violação de "unique" (ex.: nome de categoria repetido)
  if (erro?.code === '23505') return 'Já existe um registro com esse nome.'

  const mensagem = erro?.message ?? ''
  if (mensagem.includes('Capacidade do evento') || mensagem.includes('Sem permissão')) {
    return mensagem
  }
  return padrao
}
