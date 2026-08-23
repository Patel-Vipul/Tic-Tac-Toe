import Cell from "./Cell";

export type BoardProps = {
  onCellClick: (index: number) => void;
  board: (string | null)[];
};

function Board({ onCellClick, board }: BoardProps) {
  return (
    <div>
        {
            board.map((value, index) => (
                <Cell key={index} onClick={() => onCellClick(index)} value={value}/>
            ))
        }
    </div>
  );
}

export default Board;
