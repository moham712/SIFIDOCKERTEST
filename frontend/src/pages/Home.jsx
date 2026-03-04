import { useState } from 'react'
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
