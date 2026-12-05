import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <p className="text-6xl font-bold text-brand-500">404</p>
      <h1 className="mt-2 text-2xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-4 font-semibold text-brand-600 hover:underline">
        Voltar para o início
      </Link>
    </main>
  )
}

export default NaoEncontrada
