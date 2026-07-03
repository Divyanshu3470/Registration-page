import { useState } from 'react'
import './App.css'
import Form from './pages/Form'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="">
      <Form/>
    </div>
  )
}

export default App
