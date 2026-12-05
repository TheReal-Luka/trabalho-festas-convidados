import Card from './Card'

// Cartão de número grande (usado no dashboard e no painel admin).
// "icone" é um componente do lucide-react, recebido como prop (ex.: icone={Users}).
// O número é o protagonista (fonte de display); o ícone é só um apoio discreto.
function StatCard({ titulo, valor, descricao, icone: Icone }) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-gray-500">{titulo}</p>
        {Icone && <Icone className="h-4 w-4 text-accent-500" aria-hidden="true" />}
      </div>
      <p className="tabular mt-3 font-display text-4xl font-bold tracking-tight text-gray-900">{valor}</p>
      {descricao && <p className="mt-1 text-sm text-gray-400">{descricao}</p>}
    </Card>
  )
}

export default StatCard
