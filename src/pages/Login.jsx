import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PartyPopper } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  // Formulário controlado (aula 04): um objeto de State para todos os campos.
  const [formulario, setFormulario] = useState({ email: '', senha: '' })
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormulario({ ...formulario, [name]: value })
  }

  // Validação simples antes de chamar o Supabase.
  function validar() {
    const novos = {}
    if (!formulario.email.includes('@')) novos.email = 'Digite um e-mail válido.'
    if (!formulario.senha) novos.senha = 'Digite sua senha.'
    return novos
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const novos = validar()
    setErros(novos)
    if (Object.keys(novos).length > 0) return

    try {
      setEnviando(true)
      await login(formulario.email.trim(), formulario.senha)
      toast.success('Bem-vindo(a) de volta!')
      navigate('/')
    } catch {
      // Mensagem amigável em vez do erro técnico do Supabase.
      toast.error('E-mail ou senha incorretos.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <PartyPopper className="mx-auto h-10 w-10 text-accent-500" />
          <h1 className="mt-2 text-2xl font-bold text-brand-700">Festas & Convidados</h1>
          <p className="text-sm text-gray-500">Entre para organizar seus eventos</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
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
              {enviando ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
        </Card>

        <p className="mt-4 text-center text-sm text-gray-600">
          Ainda não tem conta?{' '}
          <Link to="/cadastro" className="font-semibold text-brand-600 hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </main>
  )
}

export default Login
