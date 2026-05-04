import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Nuevo from "./components/nuevo";
import Fruit from './components/Fruit'

function App() {

  const [frutas, setFrutas] = useState([
    "Manzana",
    "Plátano",
    "Naranja",
    "Fresa"
  ]);

  return (
    <div>
      <h1>Hola Mundo con React</h1>
      <p>Mi primera aplicación</p>

      <Nuevo />

      <h2>Lista de frutas</h2>

      {frutas.map((fruta, index) => (
        <Fruit key={index} name={fruta} />
      ))}

    </div>
  )
}

export default App;