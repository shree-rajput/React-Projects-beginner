import React, { useState } from 'react'

const CheckBoxes = () => {
  const [skill , setskill] = useState([]);

  function handleclick(event){
    if(event.target.checked){
          setskill([...skill , event.target.value]);
          console.log(event.target.value);
    }else{
         setskill([...skill.filter((item) => item != event.target.value)] );
         
    }
  }
  return (
    <div>
      <h4>Select your skills</h4>
      <input type='checkbox'id='php' value="php" onChange={handleclick}/>
      <label htmlFor='php'>PHP</label>
      <br/><br/>
       <input type='checkbox'id='java'onChange={handleclick}  value="java"/>
      <label htmlFor='java'>java</label>
     <br/><br/>
       <input type='checkbox'id='js'onChange={handleclick}  value="js"/>
      <label htmlFor='js'>js</label>
      <h3>{skill.toString()}</h3>
 
    </div>
  )
}

export default CheckBoxes
