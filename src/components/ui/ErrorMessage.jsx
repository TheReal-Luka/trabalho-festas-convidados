import { AlertCircle } from 'lucide-react'
import Button from './Button'

// Mensagem amigável de erro com botão "tentar de novo" (que chama refetch do TanStack Query).
// Texto escuro sobre fundo claro: o erro não depende só da cor (tem ícone e texto).
function ErrorMessage({ mensagem = 'Não foi possível carregar os dados.', onTentarDeNovo }) {
  return (
    <div className="animate-fade-in rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-center">
      <AlertCircle className="mx-auto h-8 w-8 text-red-700" aria-hidden="true" />
      <p className="mt-2 font-semibold text-red-900">{mensagem}</p>
      {onTentarDeNovo && (
        <Button variante="secundario" onClick={onTentarDeNovo} className="mt-4">
          Tentar de novo
        </Button>
      )}
    </div>
  )
}

export default ErrorMessage
