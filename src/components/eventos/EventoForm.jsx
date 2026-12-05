import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { STATUS_EVENTO } from '../../lib/constantes'

const formularioVazio = {
  nome: '',
  data_evento: '',
  local: '',
  capacidade: '',
  status: 'planejado',
}

// Mesmo formulário para CRIAR e EDITAR: na edição, "valoresIniciais" já vem preenchido.
function EventoForm({ valoresIniciais, onSalvar, enviando, textoBotao = 'Salvar' }) {
  const navigate = useNavigate()

  // Formulário controlado (aula 04): um objeto de State + handleChange com [name].
  const [formulario, setFormulario] = useState(
    valoresIniciais
      ? {
          nome: valoresIniciais.nome,
          data_evento: valoresIniciais.data_evento,
          local: valoresIniciais.local ?? '',
          capacidade: String(valoresIniciais.capacidade),
          status: valoresIniciais.status,
        }
      : formularioVazio,
  )
  const [erros, setErros] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setFormulario({ ...formulario, [name]: value })
  }

  function validar() {
    const novos = {}
    if (formulario.nome.trim().length < 2) novos.nome = 'Informe o nome do evento.'
    if (!formulario.data_evento) novos.data_evento = 'Informe a data.'
    const capacidade = Number(formulario.capacidade)
    if (!Number.isInteger(capacidade) || capacidade <= 0) {
      novos.capacidade = 'A capacidade deve ser um número inteiro maior que zero.'
    }
    return novos
  }

  function handleSubmit(event) {
    event.preventDefault()
    const novos = validar()
    setErros(novos)
    if (Object.keys(novos).length > 0) return

    // Monta o objeto no formato das colunas do banco.
    onSalvar({
      nome: formulario.nome.trim(),
      data_evento: formulario.data_evento,
      local: formulario.local.trim() || null,
      capacidade: Number(formulario.capacidade),
      status: formulario.status,
    })
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Nome do evento" name="nome" value={formulario.nome} onChange={handleChange} erro={erros.nome} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Data"
            name="data_evento"
            type="date"
            value={formulario.data_evento}
            onChange={handleChange}
            erro={erros.data_evento}
          />
          <Input
            label="Capacidade (nº de pessoas)"
            name="capacidade"
            type="number"
            min="1"
            value={formulario.capacidade}
            onChange={handleChange}
            erro={erros.capacidade}
          />
        </div>

        <Input label="Local (opcional)" name="local" value={formulario.local} onChange={handleChange} />

        <Select label="Status" name="status" value={formulario.status} onChange={handleChange}>
          {STATUS_EVENTO.map((s) => (
            <option key={s.valor} value={s.valor}>
              {s.rotulo}
            </option>
          ))}
        </Select>

        <div className="flex justify-end gap-2">
          <Button variante="secundario" onClick={() => navigate(-1)}>
            Cancelar
          </Button>
          <Button type="submit" disabled={enviando}>
            {enviando ? 'Salvando...' : textoBotao}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default EventoForm
