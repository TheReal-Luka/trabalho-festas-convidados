import { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'

// Formulário de categoria (criar ou editar), dentro de um Modal.
function CategoriaForm({ valoresIniciais, onSalvar, onCancelar, enviando }) {
  const [formulario, setFormulario] = useState({
    nome: valoresIniciais?.nome ?? '',
    descricao: valoresIniciais?.descricao ?? '',
  })
  const [erros, setErros] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setFormulario({ ...formulario, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const novos = {}
    if (formulario.nome.trim().length < 2) novos.nome = 'Informe o nome da categoria.'
    setErros(novos)
    if (Object.keys(novos).length > 0) return

    onSalvar({ nome: formulario.nome.trim(), descricao: formulario.descricao.trim() || null })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Nome" name="nome" value={formulario.nome} onChange={handleChange} erro={erros.nome} />
      <Input label="Descrição (opcional)" name="descricao" value={formulario.descricao} onChange={handleChange} />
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

export default CategoriaForm
