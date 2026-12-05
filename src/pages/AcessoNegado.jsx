import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'

function AcessoNegado() {
  return (
    <section className="py-16 text-center">
      <ShieldAlert className="mx-auto h-12 w-12 text-red-500" />
      <h1 className="mt-3 text-2xl font-bold text-red-600">Acesso negado</h1>
      <p className="mt-1 text-gray-500">Esta área é exclusiva para administradores.</p>
      <Link to="/" className="mt-4 inline-block font-semibold text-brand-600 hover:underline">
        Voltar para o início
      </Link>
    </section>
  )
}

export default AcessoNegado
