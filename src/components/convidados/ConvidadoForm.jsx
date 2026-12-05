import { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'

// Formulário controlado (aula 04), usado dentro de um Modal para adicionar OU editar.
function ConvidadoForm({ valoresIniciais, onSalvar, onCancelar, enviando }) {
  const [formulario, setFormulario] = useState({
    nome: valoresIniciais?.nome ?? '',
    email: valoresIniciais?.email ?? '',
  })
  const [erros, setErros] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setFormulario({ ...formulario, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const novos = {}
    if (formulario.nome.trim().length < 2) novos.nome = 'Informe o nome do convidado.'
    // E-mail é opcional, mas se vier preenchido precisa parecer um e-mail.
    if (formulario.email.trim() && !formulario.email.includes('@')) novos.email = 'E-mail inválido.'
    setErros(novos)
    if (Object.keys(novos).length > 0) return

    onSalvar({ nome: formulario.nome.trim(), email: formulario.email.trim() || null })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Nome" name="nome" value={formulario.nome} onChange={handleChange} erro={erros.nome} />
      <Input
        label="E-mail (opcional)"
        name="email"
        type="email"
        value={formulario.email}
        onChange={handleChange}
        erro={erros.email}
      />
      <div className="flex justify-end gap-2">
        <Button variante="secundario" onClick={onCancelar}>
          Cancelar
        </Button>
        <Button type="submit" disabled={enviando}>
          {enviando ? 'Salvando...' : 'Salvar'}
        </Button>
      </div>
    </form>
  )
}

export default ConvidadoForm
