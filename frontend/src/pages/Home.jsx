import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import '../App.css'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Yal 5awa zwroulna roa7koum</h1>
    <button onClick={() => setCount(count + 1)}>Count: {count}</button>
</>
  )
}
