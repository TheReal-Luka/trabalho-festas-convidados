import { useState } from 'react'
import { useCategoriasAtivas } from '../../hooks/useCategorias'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import Loading from '../ui/Loading'
import ErrorMessage from '../ui/ErrorMessage'

// Data de hoje no formato YYYY-MM-DD (o "en-CA" já devolve nesse formato, no fuso local).
function hoje() {
  return new Date().toLocaleDateString('en-CA')
}

function DespesaForm({ valoresIniciais, onSalvar, onCancelar, enviando }) {
  const { data: categorias, isLoading, isError, refetch } = useCategoriasAtivas()

  const [formulario, setFormulario] = useState({
    descricao: valoresIniciais?.descricao ?? '',
    valor: valoresIniciais ? String(valoresIniciais.valor) : '',
    id_categoria_despesa: valoresIniciais ? String(valoresIniciais.id_categoria_despesa) : '',
    data_despesa: valoresIniciais?.data_despesa ?? hoje(),
  })
  const [erros, setErros] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setFormulario({ ...formulario, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const novos = {}
    if (formulario.descricao.trim().length < 2) novos.descricao = 'Descreva a despesa.'
    if (formulario.valor === '' || Number(formulario.valor) < 0) novos.valor = 'Informe um valor válido (zero ou mais).'
    if (!formulario.id_categoria_despesa) novos.id_categoria_despesa = 'Escolha uma categoria.'
    if (!formulario.data_despesa) novos.data_despesa = 'Informe a data.'
    setErros(novos)
    if (Object.keys(novos).length > 0) return

    onSalvar({
      descricao: formulario.descricao.trim(),
      valor: Number(formulario.valor),
      id_categoria_despesa: Number(formulario.id_categoria_despesa),
      data_despesa: formulario.data_despesa,
    })
  }

  if (isLoading) return <Loading texto="Carregando categorias..." />
  if (isError) return <ErrorMessage onTentarDeNovo={refetch} />

  // Sem categorias ativas não dá para lançar despesa: explicamos o motivo.
  if (categorias.length === 0) {
    return (
      <div className="space-y-4">
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
          Não há categorias de despesa ativas. Peça a um administrador para cadastrar ou ativar categorias.
        </p>
        <div className="flex justify-end">
          <Button variante="secundario" onClick={onCancelar}>
            Fechar
          </Button>
        </div>
      </div>
    )
  }

  // Se a categoria da despesa foi desativada, ela não está na lista: o usuário precisa escolher outra.
  const categoriaAindaAtiva = categorias.some(
    (c) => String(c.id_categoria_despesa) === formulario.id_categoria_despesa,
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Descrição" name="descricao" value={formulario.descricao} onChange={handleChange} erro={erros.descricao} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Valor (R$)"
          name="valor"
          type="number"
          min="0"
          step="0.01"
          value={formulario.valor}
          onChange={handleChange}
          erro={erros.valor}
        />
        <Input
          label="Data"
          name="data_despesa"
          type="date"
          value={formulario.data_despesa}
          onChange={handleChange}
          erro={erros.data_despesa}
        />
      </div>

      <Select
        label="Categoria"
        name="id_categoria_despesa"
        value={categoriaAindaAtiva ? formulario.id_categoria_despesa : ''}
        onChange={handleChange}
        erro={erros.id_categoria_despesa}
      >
        <option value="">Selecione...</option>
        {categorias.map((c) => (
          <option key={c.id_categoria_despesa} value={c.id_categoria_despesa}>
            {c.nome}
          </option>
        ))}
      </Select>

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

export default DespesaForm
