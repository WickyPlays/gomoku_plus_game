import { useState } from 'react';
import './Board.scss';

interface BoardProps {
  isTurnAttack: boolean;
  setIsTurnAttack: (value: boolean) => void;
  winner: string | null;
  setWinner: (value: string) => void;
}

export default function Board({
  isTurnAttack,
  setIsTurnAttack,
  winner,
  setWinner,
}: BoardProps) {
  const initialSize = 16;
  const [board, setBoard] = useState<{[key: string]: string}>({});
  const [bounds, setBounds] = useState({
    minRow: -initialSize,
    maxRow: initialSize,
    minCol: -initialSize,
    maxCol: initialSize
  });

  const handleClick = (row: number, col: number) => {
    const key = `${row},${col}`;
    if (board[key] || winner) return;

    const newBoard = {...board};
    newBoard[key] = isTurnAttack ? 'O' : 'X';
    setBoard(newBoard);

    // Expand board if move is at the edge
    const expandAmount = 5;
    let newBounds = {...bounds};
    
    if (row <= bounds.minRow + 2) {
      newBounds.minRow = bounds.minRow - expandAmount;
    }
    if (row >= bounds.maxRow - 2) {
      newBounds.maxRow = bounds.maxRow + expandAmount;
    }
    if (col <= bounds.minCol + 2) {
      newBounds.minCol = bounds.minCol - expandAmount;
    }
    if (col >= bounds.maxCol - 2) {
      newBounds.maxCol = bounds.maxCol + expandAmount;
    }
    
    if (JSON.stringify(newBounds) !== JSON.stringify(bounds)) {
      setBounds(newBounds);
    }

    if (checkWin(newBoard, row, col)) {
      setWinner(isTurnAttack ? 'O' : 'X');
      return;
    }

    setIsTurnAttack(!isTurnAttack);
  };

  const checkWin = (currentBoard: {[key: string]: string}, row: number, col: number) => {
    const player = currentBoard[`${row},${col}`];
    const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];

    return directions.some(([dx, dy]) => {
      let count = 1;
      for (let i = 1; i < 5; i++) {
        const newRow = row + i * dx;
        const newCol = col + i * dy;
        if (currentBoard[`${newRow},${newCol}`] === player) count++;
        else break;
      }
      for (let i = 1; i < 5; i++) {
        const newRow = row - i * dx;
        const newCol = col - i * dy;
        if (currentBoard[`${newRow},${newCol}`] === player) count++;
        else break;
      }
      return count >= 5;
    });
  };

  const rows = [];
  for (let row = bounds.minRow; row <= bounds.maxRow; row++) {
    const cols = [];
    for (let col = bounds.minCol; col <= bounds.maxCol; col++) {
      const key = `${row},${col}`;
      cols.push(
        <div
          key={col}
          className={`square ${board[key] ? `square-${board[key].toLowerCase()}` : ''}`}
          onClick={() => handleClick(row, col)}
        >
          {board[key]}
        </div>
      );
    }
    rows.push(
      <div key={row} className="board-row">
        {cols}
      </div>
    );
  }

  return <div className="board">{rows}</div>;
}