import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PartyPopper } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

function Cadastro() {
  const { cadastrar } = useAuth()
  const navigate = useNavigate()

  const [formulario, setFormulario] = useState({ nome: '', email: '', senha: '' })
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormulario({ ...formulario, [name]: value })
  }

  function validar() {
    const novos = {}
    if (formulario.nome.trim().length < 2) novos.nome = 'Digite seu nome.'
    if (!formulario.email.includes('@')) novos.email = 'Digite um e-mail válido.'
    if (formulario.senha.length < 6) novos.senha = 'A senha precisa ter pelo menos 6 caracteres.'
    return novos
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const novos = validar()
    setErros(novos)
    if (Object.keys(novos).length > 0) return

    try {
      setEnviando(true)
      await cadastrar(formulario.nome.trim(), formulario.email.trim(), formulario.senha)
      toast.success('Conta criada com sucesso!')
      navigate('/')
    } catch (erro) {
      if (erro.message?.toLowerCase().includes('already registered')) {
        toast.error('Este e-mail já está cadastrado.')
      } else {
        toast.error('Não foi possível criar a conta. Tente novamente.')
      }
    } finally {
      setEnviando(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <PartyPopper className="mx-auto h-10 w-10 text-accent-500" />
          <h1 className="mt-2 text-2xl font-bold text-brand-700">Criar conta</h1>
          <p className="text-sm text-gray-500">Comece a organizar suas festas</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nome"
              name="nome"
              value={formulario.nome}
              onChange={handleChange}
              erro={erros.nome}
            />
            <Input
              label="E-mail"
              name="email"
              type="email"
              value={formulario.email}
              onChange={handleChange}
              erro={erros.email}
            />
            <Input
              label="Senha"
              name="senha"
              type="password"
              value={formulario.senha}
              onChange={handleChange}
              erro={erros.senha}
            />
            <Button type="submit" disabled={enviando} className="w-full">
              {enviando ? 'Criando...' : 'Criar conta'}
            </Button>
          </form>
        </Card>

        <p className="mt-4 text-center text-sm text-gray-600">
          Já tem conta?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </main>
  )
}

export default Cadastro
