import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 120;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  
  const directionRef = useRef(direction);
  
  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      const collision = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!collision) break;
    }
    return newFood;
  }, [snake]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        if (document.activeElement?.tagName !== 'BUTTON') {
          e.preventDefault();
        }
      }
      
      if (!isPlaying) return;

      const { x, y } = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const moveSnake = () => {
      setSnake(prev => {
        const head = prev[0];
        const newHead = { x: head.x + directionRef.current.x, y: head.y + directionRef.current.y };
        
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setIsGameOver(true);
          setIsPlaying(false);
          return prev;
        }

        if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          setIsPlaying(false);
          return prev;
        }

        const newSnake = [newHead, ...prev];
        
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 8);
          setFood(generateFood());
        } else {
          newSnake.pop();
        }
        
        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(intervalId);
  }, [isPlaying, isGameOver, food, generateFood]);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
    setFood(generateFood());
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="flex justify-between items-end w-full max-w-[400px] mb-4 font-pixel text-[10px] md:text-[12px] text-cyan">
        <div>
          <div className="mb-2 text-magenta">{"// SECTOR_YIELD"}</div>
          <div className="text-xl">{score.toString().padStart(4, '0')}</div>
        </div>
        {isGameOver && <div className="text-magenta font-bold glitch-text animate-pulse" data-text="FATAL_ERR">FATAL_ERR</div>}
      </div>

      <div 
        className="relative bg-black border-[2px] border-cyan p-1 shadow-[0_0_10px_rgba(0,255,255,0.2)]"
        style={{ width: GRID_SIZE * 20 + 12, height: GRID_SIZE * 20 + 12 }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {snake.map((segment, i) => (
          <div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`absolute ${i === 0 ? 'bg-white z-10' : 'bg-cyan z-0'}`}
            style={{
              width: 18,
              height: 18,
              left: segment.x * 20 + 6,
              top: segment.y * 20 + 6,
            }}
          />
        ))}

        <div
          className={`absolute bg-magenta z-0 ${isPlaying ? 'animate-pulse' : ''}`}
          style={{
            width: 16,
            height: 16,
            left: food.x * 20 + 7,
            top: food.y * 20 + 7,
            boxShadow: '0 0 8px var(--color-magenta)'
          }}
        />
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {!isPlaying && !isGameOver && (
          <button onClick={startGame} className="btn-glitch px-4 py-2">
            INIT_SEQUENCE
          </button>
        )}
        {isGameOver && (
          <button onClick={startGame} className="btn-glitch px-4 py-2">
            REBOOT_SYS
          </button>
        )}
        {isPlaying && (
          <button onClick={() => setIsPlaying(false)} className="btn-glitch px-4 py-2">
            HALT_EXECUTION
          </button>
        )}
        {!isPlaying && snake.length > 0 && !isGameOver && (
          <button onClick={() => setIsPlaying(true)} className="btn-glitch px-4 py-2">
            RESUME_EXEC
          </button>
        )}
      </div>
    </div>
  );
}
