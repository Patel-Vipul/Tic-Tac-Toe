import React from "react";
import Board from "./components/Board";

import "./css/index.css";

function App() {
  const [board, setBoard] = React.useState<(string | null)[]>(() =>
    Array(9).fill(null),
  );
  const [isX, setIsX] = React.useState<boolean>(true);
  const [winner, setWinner] = React.useState<string | null>(null);

  //helpers
  const getWinner = (currentBoard: (string | null)[]) => {
    const WINNER_COMBO = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (const [a, b, c] of WINNER_COMBO) {
      if (currentBoard[a] && currentBoard[b] && currentBoard[c]) {
        if (
          currentBoard[a] === currentBoard[b] &&
          currentBoard[b] === currentBoard[c]
        ) {
          return currentBoard[a];
        }
      }
    }
    return null;
  };
  //handlers
  const handleClick = (i: number) => {
    if (board[i] !== null) return;
    if (winner !== null) return;

    const newBoard = [...board];

    newBoard[i] = !isX ? "O" : "X";
    setIsX((prev) => !prev);
    setBoard(newBoard);

    const result = getWinner(newBoard);
    if (newBoard.every((slot) => slot !== null) && result === null) {
      setWinner("Draw");
    } else {
      setWinner(result);
    }
  };

   const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsX(true);
    setWinner(null);
  };

  return (
    <div className="app">
      <div className="chalkboard">
        <h1 className="title">tic · tac · toe</h1>
        <p className="subtitle">two player</p>
        <Board board={board} onCellClick={handleClick} />
        <div className="status">
          {winner === "Draw" ?
            "it's a draw!"
          : winner ?
            <>
              winner:{" "}
              <span className={winner === "X" ? "mark-x" : "mark-o"}>
                {winner}
              </span>
            </>
          : <>
              turn:{" "}
              <span className={isX ? "mark-x" : "mark-o"}>
                {isX ? "X" : "O"}
              </span>
            </>
          }
        </div>
        <button className="reset-btn" onClick={handleReset}>
          new game
        </button>
      </div>
    </div>
  );
}

export default App;
