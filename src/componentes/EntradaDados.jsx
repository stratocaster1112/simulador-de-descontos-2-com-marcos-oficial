function EntradaDados({ valor, setValor }) {
  return (
    <input
      type="number"
      placeholder="Valor do produto"
      value={valor}
      onChange={(e) => setValor(e.target.value)}
    />
  )
}

export default EntradaDados