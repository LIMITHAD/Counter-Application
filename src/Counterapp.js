import React, { useState } from 'react'

function Counterapp() {
  const [first, setfirst] = useState(0)

  const increment = () => {
    setfirst(first + 1)
  }

  const decrement = () => {
    if (first > 0) {
      setfirst(first - 1)
    }
  }

  return (
    <div className="counter-container">
      <h2 className="count-text">Count: {first}</h2>

      <div className="btn-group">
        <button className="btn increment" onClick={increment}>+</button>
        <button className="btn decrement" onClick={decrement}>-</button>
      </div>
    </div>
  )
}

export default Counterapp
