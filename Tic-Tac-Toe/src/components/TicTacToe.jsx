import { useState } from "react";
import "./TicTacToe.css";
export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [msg, setmsg] = useState("X's turn");

  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function checkWinner(newBoard) {
    for (let pattern of winningPatterns) {
      const [a, b, c] = pattern;

      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        return newBoard[a];
      }
    }
    return null;
  }

  function handleClick(index) {
    if (board[index]) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";

    const winner = checkWinner(newBoard);

    setBoard(newBoard);

    if (winner) {
      alert(`${winner} wins!`);
    } else {
      setIsXTurn(!isXTurn);
      setmsg(!isXTurn ? "X's turn" : "O's turn");
    }
  }

  function handleClickmsg() {
    setBoard(Array(9).fill(null));
  }

  return (
    <div className="main">
      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className="cell"
          >
            {value}
          </button>
        ))}
      </div>

      <br></br>
      <br></br>
      <button onClick={handleClickmsg} className="resetBtn">
        Reset it
      </button>
      <p className="msg">{msg}</p>
    </div>
  );
}
