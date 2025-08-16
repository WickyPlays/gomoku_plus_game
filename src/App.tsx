import "./App.scss";
import { useState, useEffect } from "react";
import Board from "./components/Board";

function App() {
  const [isTurnAttack, setIsTurnAttack] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning) {
      timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  const resetGame = () => {
    setIsTurnAttack(false);
    setWinner(null);
    setTimeElapsed(0);
    setIsRunning(true);
  };

  const handleWin = (winner: string) => {
    setWinner(winner);
    setIsRunning(false);
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Gomoku+</h1>
        <div className="game-info">
          <p className="current-turn">Current turn: {isTurnAttack ? "O" : "X"}</p>
          <p className="timer">Time: {formatTime(timeElapsed)}</p>
        </div>
      </div>
      
      <Board
        isTurnAttack={isTurnAttack}
        setIsTurnAttack={setIsTurnAttack}
        winner={winner}
        setWinner={handleWin}
      />

      {winner && (
        <div className="winner-dialog">
          <div className="dialog-content">
            <h2>Player {winner} wins!</h2>
            <p>Time: {formatTime(timeElapsed)}</p>
            <button onClick={resetGame}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default App;