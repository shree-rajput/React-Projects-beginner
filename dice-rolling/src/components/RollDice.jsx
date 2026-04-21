import React, { useState } from 'react'
import Die from './Die.jsx';
import './RollDice.css';
const RollDice = () => {
    let [val, setVal] = useState(0);
    function genRandom (){
        return (Math.floor(Math.random() *6));
    }

    function handlechange(){
        setVal(genRandom);
    }


  return (
    <div className='container'>
          
          <div className='dice'>
        <Die show_num={val}/>
       <Die show_num={val}/>
       </div>
    
          <button onClick={handlechange}>Roll dice</button>
    
    </div>
  );
};

export default RollDice;
