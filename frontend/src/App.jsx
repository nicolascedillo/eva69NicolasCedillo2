import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import ReservasTabla from './components/ReservasTabla.jsx'
import ReservaFormulario from './components/ReservaFormulario.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Reservas</h1>
        <ReservaFormulario />

        <br />

        <h2>Tabla</h2>

        <ReservasTabla />
    </>
  )
}

export default App
