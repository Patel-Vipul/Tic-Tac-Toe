import React from "react";
import Board from "./components/Board";

import "./css/index.css";

function App() {
  const [board, setBoard] = React.useState<(string | null)[]>(() =>
    Array(9).fill(null),
  );
  const [isX, setIsX] = React.useState<boolean>(true);
  const [winner, setWinner] = React.useState<string | null>(null);
  const [winningLine, setWinningLine] = React.useState<number[] | null>(null);

  //helpers
  const getWinner = (currentBoard: (string | null)[]) => {
  const WINNER_COMBO = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  for (const combo of WINNER_COMBO) {
    const [a, b, c] = combo;
    if (
      currentBoard[a] &&
      currentBoard[a] === currentBoard[b] &&
      currentBoard[b] === currentBoard[c]
    ) {
      return { mark: currentBoard[a], combo };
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
  if (result) {
    setWinner(result.mark);
    setWinningLine(result.combo);
  } else if (newBoard.every((slot) => slot !== null)) {
    setWinner("Draw");
  }
};

   const handleReset = () => {
  setBoard(Array(9).fill(null));
  setIsX(true);
  setWinner(null);
  setWinningLine(null);
};

const getLineClass = (combo: number[] | null) => {
  if (!combo) return "";
  const map: Record<string, string> = {
    "0,1,2": "row-0", "3,4,5": "row-1", "6,7,8": "row-2",
    "0,3,6": "col-0", "1,4,7": "col-1", "2,5,8": "col-2",
    "0,4,8": "diag-1", "2,4,6": "diag-2",
  };
  return map[combo.join(",")] || "";
};

  return (
    <div className="app">
      <div className="chalkboard">
        <h1 className="title">tic · tac · toe</h1>
        <p className="subtitle">two player</p>
        <Board board={board} onCellClick={handleClick} winLineClass={getLineClass(winningLine)}/>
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
