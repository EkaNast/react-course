import { ArrowLeft } from 'lucide-react'
import boxXs from './assets/images/box-xs.svg'
import './App.css'

function App() {
  return (
    <main>
      <button type="button" aria-label="Назад">
        <ArrowLeft aria-hidden="true" />
      </button>

      <img src={boxXs} alt="Короб XS" />
    </main>
  )
}

export default App