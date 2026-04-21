import React, { useState } from 'react'
import Clock from './Clock';

const Dropdown = () => {
    const [val,setval] = useState();
  return (
    <div>
      <select onChange={(event) => setval(event.target.value)}>
        <option value="pink">Pink</option>
        <option value="green">Green</option>
        <option value="yellow">Yellow</option>
        <option value="red">Red</option>
      </select>
      <h3>{val}</h3>
      <Clock colors= {val}/>
    </div>
  )
}

export default Dropdown
