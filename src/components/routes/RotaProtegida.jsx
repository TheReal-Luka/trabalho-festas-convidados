import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Loading from '../ui/Loading'

// Igual à RotaAdmin da aula 05, mas exige apenas estar logado.
// Atenção: isto só organiza a navegação. Quem protege os dados de verdade é o RLS.
function RotaProtegida({ children }) {
  const { user, carregando } = useAuth()

  if (carregando) return <Loading tela texto="Verificando login..." />
  if (!user) return <Navigate to="/login" replace />

  return children
}

export default RotaProtegida
