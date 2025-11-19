import React, { useState } from 'react'

const CounterApp = () => {
  const [number, setNumber] = useState(0)

  const handleIncrease = () => {
    setNumber(number + 1)
  }
  const handleDecrease = () => {
    setNumber(number - 1)
  }
  const handleReset = () => {
    setNumber(0)
  }
  return (
    <div>
      <div className="timer-container">
        <div className='container'>
          <h2>Count: {number}</h2>
          <div className='btn-container'>
            <button onClick={handleIncrease}>Increase</button>
            <button onClick={handleDecrease}>Decrease</button>
            <button onClick={handleReset}>Reset</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CounterApp