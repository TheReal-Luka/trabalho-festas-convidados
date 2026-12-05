import Card from '../ui/Card'
import { formatarMoeda } from '../../lib/formatadores'

// Total geral e total por categoria, calculados da lista com reduce().
function ResumoDespesas({ despesas }) {
  const totalGeral = despesas.reduce((soma, d) => soma + Number(d.valor), 0)

  // Agrupa somando por nome de categoria: { Buffet: 500, Bebidas: 200 }
  const porCategoria = despesas.reduce((grupos, d) => {
    const nome = d.categorias_despesas?.nome ?? 'Categoria inativa'
    grupos[nome] = (grupos[nome] ?? 0) + Number(d.valor)
    return grupos
  }, {})

  // Object.entries transforma em lista para ordenar do maior para o menor gasto.
  const linhas = Object.entries(porCategoria).sort((a, b) => b[1] - a[1])

  return (
    <Card>
      <p className="text-sm text-gray-500">Total gasto</p>
      <p className="text-3xl font-bold text-brand-700">{formatarMoeda(totalGeral)}</p>

      {linhas.length > 0 && (
        <ul className="mt-4 space-y-2 border-t border-gray-100 pt-3 text-sm">
          {linhas.map(([nome, valor]) => (
            <li key={nome} className="flex justify-between">
              <span className="text-gray-600">{nome}</span>
              <span className="font-semibold">{formatarMoeda(valor)}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default ResumoDespesas
