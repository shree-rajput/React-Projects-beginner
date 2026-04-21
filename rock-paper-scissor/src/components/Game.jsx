import React, { useState } from 'react';

export default function Game() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");

  const play = (uc) => {
    const cc = Math.floor(Math.random() * 3) + 1; // computer 1–3

    setUserChoice(uc);
    setComputerChoice(cc);
    // 1=Rock  2=Paper  3=Scissors
    if (uc === cc) {
      setResult("Draw");
    }
    else if (
      (uc === 1 && cc === 3) ||
      (uc === 2 && cc === 1) ||
      (uc === 3 && cc === 2)
    ){
      setResult("You Win !");
    }
    else {
      setResult("Computer Wins !");
    }
  }

  const nameFromNumber = (num) => {
    if (num === 1) return "Rock";
    if (num === 2) return "Paper";
    if (num === 3) return "Scissors";
    return "";
  }

  return (
    <div style={{ padding: "20px" }} className='main'>
      <h2>Rock Paper Scissors</h2>

      {/* Buttons */}
      <div className='btns'>
      <button onClick={() => play(1)}>Rock</button>
      <button onClick={() => play(2)}>Paper</button>
      <button onClick={() => play(3)}>Scissors</button>
     </div>
      {/* Display choices */}
      <div style={{ marginTop: "20px" }}>
        <p>User: {nameFromNumber(userChoice)}</p>
        <p>Computer: {nameFromNumber(computerChoice)}</p>
        <h3>{result}</h3>
      </div>
    </div>
  );
}
