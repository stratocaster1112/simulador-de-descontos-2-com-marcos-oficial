function TabelaParcelas({ parcelas }) {
  return (
    <div className="parcelas">
      <h3>Parcelas</h3>

      {parcelas.map((item, index) => (
        <p key={index}>
          {item.vezes}x de R$ {item.valor}
        </p>
      ))}
    </div>
  )
}

export default TabelaParcelas