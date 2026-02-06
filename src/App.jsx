import { useState } from 'react'
import './App.css'
import WordGame from './components/WordGame'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
        <WordGame startWord='학교'/>
    </div>
  )
}

export default App
