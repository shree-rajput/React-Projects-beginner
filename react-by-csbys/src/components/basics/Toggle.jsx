import React, { useState } from 'react'

const Toggle = () => {
  const [display , setDisplay] = useState(true);
  return (
    <div>
      <h1>Toggle in React js</h1>
      <button onClick={() => setDisplay(!display)}>Toggle me</button>
      {
        display ? <h1>Shree rajput</h1> : <h1>nothing</h1>
      }
    </div>
  )
}

export default Toggle
