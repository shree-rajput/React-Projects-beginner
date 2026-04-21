import React from 'react'
import './Button.css';

function Button({icons , name}) {
  return (
    <div>
    <p>{icons}</p>
      <button>{name}</button>
    </div>
  );
}

export default Button;
