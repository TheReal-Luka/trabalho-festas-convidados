import { useAuth } from '../contexts/AuthContext'
import Card from '../components/ui/Card'

// Versão provisória: os cards com totais entram na Fase 6.
function Dashboard() {
  const { perfil, isAdmin } = useAuth()

  return (
    <section>
      <h1 className="text-2xl font-bold">Olá, {perfil?.nome}! 🎉</h1>
      <Card className="mt-4">
        <p className="text-gray-600">
          Você está logado como{' '}
          <strong className="text-brand-700">{isAdmin ? 'administrador' : 'usuário comum'}</strong>.
        </p>
      </Card>
    </section>
  )
}

export default Dashboard
