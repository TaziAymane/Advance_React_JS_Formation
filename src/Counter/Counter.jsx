import React, { useState } from 'react'

export default function Counter() {
  const [counter, setCounter] = useState(0);
  return (
    <div>
      <span>
        <button onClick={() => { setCounter(counter + 1)}}>click to increment</button>
        <button onClick={() => { setCounter(counter - 1)}}>click to dicrement</button>
        <button onClick={() => { setCounter(0) }}>reset</button>
        Il ya {counter} secondes
      </span>
    </div>
  )
}
