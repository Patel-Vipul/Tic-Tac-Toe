export type CellProps = {
  onClick: () => void;
  value: string | null;
};

function Cell({ onClick, value }: CellProps) {
  return <button onClick={onClick}>{value}</button>;
}

export default Cell;
