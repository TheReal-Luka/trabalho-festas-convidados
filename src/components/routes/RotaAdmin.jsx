import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Loading from '../ui/Loading'

// Versão da aula 05, mas o perfil agora vem do banco (via AuthContext), não de um objeto fixo.
function RotaAdmin({ children }) {
  const { isAdmin, carregando } = useAuth()

  if (carregando) return <Loading tela texto="Verificando permissão..." />
  if (!isAdmin) return <Navigate to="/acesso-negado" replace />

  return children
}

export default RotaAdmin
