import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Loading from '../ui/Loading'

// Para /login e /cadastro: quem já está logado é mandado para o início.
function RotaPublica({ children }) {
  const { user, carregando } = useAuth()

  if (carregando) return <Loading tela />
  if (user) return <Navigate to="/" replace />

  return children
}

export default RotaPublica
