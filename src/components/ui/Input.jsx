// Campo de formulário com rótulo. É "controlado": value e onChange vêm do componente pai.
function Input({ label, name, erro, ...resto }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        className={`mt-1 w-full rounded-lg border bg-white p-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 ${
          erro ? 'border-red-400' : 'border-gray-300'
        }`}
        {...resto}
      />
      {erro && <p className="mt-1 text-xs text-red-600">{erro}</p>}
    </div>
  )
}

export default Input
