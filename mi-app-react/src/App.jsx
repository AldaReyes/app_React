import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Nuevo from "./components/nuevo";

function App() {
  return (
    <div>
      <h1>Hola Mundo con React</h1>
      <p>Mi primera aplicación</p>
      <Nuevo />
    </div>
  )
}

export default App