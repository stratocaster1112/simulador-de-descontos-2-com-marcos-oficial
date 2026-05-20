import { useState } from 'react'
import EntradaDados from './componentes/EntradaDados'
import SeletorPerfil from './componentes/SeletorPerfil'
import BotaoAcao from './componentes/BotaoAcao'
import ExibicaoResultado from './componentes/ExibicaoResultado'
import TabelaParcelas from './componentes/TabelaParcelas'

function App() {
  const [valor, setValor] = useState('')
  const [perfil, setPerfil] = useState('Comum')
  const [resultado, setResultado] = useState(null)
  const [mensagem, setMensagem] = useState('')
  const [parcelas, setParcelas] = useState([])

  function calcular() {
    let desconto = 0

    switch (perfil) {
      case 'VIP':
        desconto = 20
        break

      case 'Funcionário':
        desconto = 30
        break

      case 'Parceiro':
        desconto = 15
        break

      default:
        desconto = 5
    }

    const valorFinal = valor - (valor * desconto / 100)

    setResultado(valorFinal)

    if (desconto >= 30) {
      setMensagem('Maior desconto aplicado!')

    } else if (desconto >= 20) {
      setMensagem('Cliente VIP!')
      
    } else {
      setMensagem('Desconto aplicado com sucesso!')
    }

    let lista = []

    for (let i = 1; i <= 6; i++) {
      lista.push({
        vezes: i,
        valor: (valorFinal / i).toFixed(2)
      })
    }

    setParcelas(lista)
  }

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>PDV Digital</h2>

        <EntradaDados valor={valor} setValor={setValor} />

        <SeletorPerfil perfil={perfil} setPerfil={setPerfil} />

        <BotaoAcao calcular={calcular} />

        <ExibicaoResultado
          resultado={resultado}
          mensagem={mensagem}
        />

        <TabelaParcelas parcelas={parcelas} />
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#f2f2f2'
  },

  box: {
    background: 'white',
    padding: '25px',
    borderRadius: '10px',
    width: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },

  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#6c8f42'
  }
}


export default App