export type CellProps = {
  onClick: () => void;
  value: string | null;
};

function Cell({ onClick, value }: CellProps) {
  return (
    <button
      className={`cell ${value ? "filled" : ""} ${
        value === "X" ? "x"
        : value === "O" ? "o"
        : ""
      }`}
      onClick={onClick}>
      {value}
    </button>
  );
}

export default Cell;
