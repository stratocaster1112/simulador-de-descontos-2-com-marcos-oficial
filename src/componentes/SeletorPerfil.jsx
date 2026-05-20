function SeletorPerfil({ perfil, setPerfil }) {
  return (
    <select
      value={perfil}
      onChange={(e) => setPerfil(e.target.value)}
    >
      <option>VIP</option>
      <option>Funcionário</option>
      <option>Parceiro</option>
      <option>Comum</option>
    </select>
  )
}

export default SeletorPerfil