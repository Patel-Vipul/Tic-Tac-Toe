import Cell from "./Cell";

export type BoardProps = {
  onCellClick: (index: number) => void;
  board: (string | null)[];
  winLineClass: string;
};

function Board({ onCellClick, board, winLineClass }: BoardProps) {
  return (
    <div className="board">
      {board.map((value, index) => (
        <Cell key={index} onClick={() => onCellClick(index)} value={value} />
      ))}
      {winLineClass && <div className={`win-line ${winLineClass}`} />}
    </div>
  );
}

export default Board;