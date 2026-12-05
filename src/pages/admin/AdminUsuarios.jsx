import { useListaPerfis } from '../../hooks/usePerfis'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Loading from '../../components/ui/Loading'
import ErrorMessage from '../../components/ui/ErrorMessage'
import EmptyState from '../../components/ui/EmptyState'
import { formatarDataHora } from '../../lib/formatadores'

function AdminUsuarios() {
  const { data: perfis, isLoading, isError, refetch } = useListaPerfis()

  if (isLoading) return <Loading texto="Carregando usuários..." />
  if (isError) return <ErrorMessage onTentarDeNovo={refetch} />
  if (perfis.length === 0) return <EmptyState titulo="Nenhum usuário cadastrado" />

  return (
    <Card className="overflow-x-auto p-0">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead className="border-b border-gray-100 bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-semibold">Nome</th>
            <th className="px-4 py-3 font-semibold">Perfil</th>
            <th className="px-4 py-3 font-semibold">Cadastro</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {perfis.map((p) => (
            <tr key={p.id_perfil} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-semibold">{p.nome}</td>
              <td className="px-4 py-3">
                <Badge className={p.perfil === 'admin' ? 'bg-accent-500 text-white' : 'bg-gray-100 text-gray-700'}>
                  {p.perfil}
                </Badge>
              </td>
              <td className="px-4 py-3">{formatarDataHora(p.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}

export default AdminUsuarios
