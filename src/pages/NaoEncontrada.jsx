import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <p className="font-display text-8xl font-bold tracking-tighter text-brand-600">404</p>
      <h1 className="mt-2 text-3xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-4 font-semibold text-brand-600 hover:underline">
        Voltar para o início
      </Link>
    </main>
  )
}

export default NaoEncontrada
