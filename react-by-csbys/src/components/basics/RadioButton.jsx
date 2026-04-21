import React, { useState } from 'react'

const RadioButton = () => {
    const [gender , setgender] = useState('female');
    function handleChange(event){
         setgender(event.target.value);
        //  console.log(event);
    }

    const [city , setCity] = useState('indore');
    
     function handleDropdown(event) {
        setCity(event.target.value);
     }
  return (
    <div>
      <h1>how to handle radio button and drop down</h1>
      <input type='radio' name='gender' id='male' onChange={handleChange} value='male'checked={gender == 'male'}/> 
      <label htmlFor='male'>: Male</label>
      <input type='radio' name='gender' id='female'onChange={handleChange} value='female' checked={gender == 'female'}/>   <label htmlFor='female'  >: FeMale</label>
      <h4>{gender}</h4>


      <select onChange={handleDropdown} defaultValue='Indore'>
        <option value="Indore">Indore</option>
        <option value="Bhopal">Bhopal</option>
        <option value="Pune" >Pune</option>
        <option value="Banglore">Banglore</option>
      </select>
      <h4>selected city : {city}</h4>
    </div>
  )
}

export default RadioButton
