function ExibicaoResultado({ resultado, mensagem }) {
  if (resultado === null) {
    return null
  }

  return (
    <div className="resultado">
      <h3>Resultado</h3>

      <p>
        Total: R$ {resultado.toFixed(2)}
      </p>

      <p>{mensagem}</p>
    </div>
  )
}

export default ExibicaoResultado