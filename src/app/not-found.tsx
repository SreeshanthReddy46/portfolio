"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Play, RotateCcw } from "lucide-react";

export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Snake game states
  const snakeRef = useRef<{ x: number; y: number }[]>([
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 },
  ]);
  const foodRef = useRef<{ x: number; y: number }>({ x: 5, y: 5 });
  const directionRef = useRef<"UP" | "DOWN" | "LEFT" | "RIGHT">("UP");
  const nextDirectionRef = useRef<"UP" | "DOWN" | "LEFT" | "RIGHT">("UP");

  const GRID_SIZE = 20;
  const CELL_COUNT = 20;

  // Load high score
  useEffect(() => {
    const saved = localStorage.getItem("snake_high_score");
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  const spawnFood = () => {
    const newFood = {
      x: Math.floor(Math.random() * CELL_COUNT),
      y: Math.floor(Math.random() * CELL_COUNT),
    };
    // Ensure food doesn't spawn on snake body
    const onSnake = snakeRef.current.some(
      (segment) => segment.x === newFood.x && segment.y === newFood.y
    );
    if (onSnake) {
      spawnFood();
    } else {
      foodRef.current = newFood;
    }
  };

  const startGame = () => {
    snakeRef.current = [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 },
    ];
    directionRef.current = "UP";
    nextDirectionRef.current = "UP";
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
    spawnFood();
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying || gameOver) return;
      const key = e.key;

      if ((key === "ArrowUp" || key === "w") && directionRef.current !== "DOWN") {
        nextDirectionRef.current = "UP";
      } else if ((key === "ArrowDown" || key === "s") && directionRef.current !== "UP") {
        nextDirectionRef.current = "DOWN";
      } else if ((key === "ArrowLeft" || key === "a") && directionRef.current !== "RIGHT") {
        nextDirectionRef.current = "LEFT";
      } else if ((key === "ArrowRight" || key === "d") && directionRef.current !== "LEFT") {
        nextDirectionRef.current = "RIGHT";
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, gameOver]);

  // Main game loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const gameInterval = setInterval(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      directionRef.current = nextDirectionRef.current;
      const head = { ...snakeRef.current[0] };

      switch (directionRef.current) {
        case "UP":
          head.y -= 1;
          break;
        case "DOWN":
          head.y += 1;
          break;
        case "LEFT":
          head.x -= 1;
          break;
        case "RIGHT":
          head.x += 1;
          break;
      }

      // Check wall collision
      if (head.x < 0 || head.x >= CELL_COUNT || head.y < 0 || head.y >= CELL_COUNT) {
        setGameOver(true);
        setIsPlaying(false);
        return;
      }

      // Check self collision
      const selfCollision = snakeRef.current.some(
        (segment) => segment.x === head.x && segment.y === head.y
      );
      if (selfCollision) {
        setGameOver(true);
        setIsPlaying(false);
        return;
      }

      // Move snake
      const newSnake = [head, ...snakeRef.current];

      // Check food eating
      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        setScore((prev) => {
          const nextScore = prev + 10;
          if (nextScore > highScore) {
            setHighScore(nextScore);
            localStorage.setItem("snake_high_score", nextScore.toString());
          }
          return nextScore;
        });
        spawnFood();
      } else {
        newSnake.pop();
      }

      snakeRef.current = newSnake;

      // Draw Grid, Snake & Food
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw board border grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= CELL_COUNT; i++) {
        ctx.beginPath();
        ctx.moveTo(i * GRID_SIZE, 0);
        ctx.lineTo(i * GRID_SIZE, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * GRID_SIZE);
        ctx.lineTo(canvas.width, i * GRID_SIZE);
        ctx.stroke();
      }

      // Draw food with brand pulse
      ctx.fillStyle = "#ff007f";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#ff007f";
      ctx.beginPath();
      ctx.arc(
        foodRef.current.x * GRID_SIZE + GRID_SIZE / 2,
        foodRef.current.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.shadowBlur = 0; // reset shadow

      // Draw snake segments with gradients
      snakeRef.current.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? "#00f0ff" : "rgba(0, 240, 255, 0.6)";
        if (index === 0) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#00f0ff";
        }
        ctx.fillRect(
          segment.x * GRID_SIZE + 1,
          segment.y * GRID_SIZE + 1,
          GRID_SIZE - 2,
          GRID_SIZE - 2
        );
        ctx.shadowBlur = 0;
      });
    }, 100);

    return () => clearInterval(gameInterval);
  }, [isPlaying, gameOver, highScore]);

  // Initial draw
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw basic empty grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= CELL_COUNT; i++) {
      ctx.beginPath();
      ctx.moveTo(i * GRID_SIZE, 0);
      ctx.lineTo(i * GRID_SIZE, canvas.height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * GRID_SIZE);
      ctx.lineTo(canvas.width, i * GRID_SIZE);
      ctx.stroke();
    }
  }, []);

  const handleMobileDir = (dir: "UP" | "DOWN" | "LEFT" | "RIGHT") => {
    if (!isPlaying || gameOver) return;
    if (dir === "UP" && directionRef.current !== "DOWN") nextDirectionRef.current = "UP";
    if (dir === "DOWN" && directionRef.current !== "UP") nextDirectionRef.current = "DOWN";
    if (dir === "LEFT" && directionRef.current !== "RIGHT") nextDirectionRef.current = "LEFT";
    if (dir === "RIGHT" && directionRef.current !== "LEFT") nextDirectionRef.current = "RIGHT";
  };

  return (
    <main className="w-full min-h-screen bg-[#050505] text-white flex flex-col justify-center items-center p-6 relative overflow-hidden select-none">
      {/* Background neon grid light */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div className="w-[800px] h-[800px] bg-gradient-to-tr from-[#00f0ff]/5 to-[#ff007f]/5 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-4xl w-full flex flex-col lg:flex-row items-center gap-12 relative z-10">
        
        {/* Left Side: Game Box */}
        <div className="flex flex-col items-center gap-4 bg-white/[0.02] border border-white/10 p-6 rounded-3xl backdrop-blur-md shadow-2xl">
          <div className="flex justify-between w-full text-xs font-semibold uppercase tracking-[0.25em] text-white/50 px-2">
            <span>Score: <span className="text-[#00f0ff] font-mono font-bold text-sm tabular-nums">{score}</span></span>
            <span>Hi-Score: <span className="text-[#ff007f] font-mono font-bold text-sm tabular-nums">{highScore}</span></span>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a]">
            <canvas
              ref={canvasRef}
              width={400}
              height={400}
              className="max-w-[280px] sm:max-w-[360px] md:max-w-[400px] aspect-square block"
            />

            {/* Game overlays */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center gap-6 p-6 text-center">
                {gameOver ? (
                  <>
                    <h3 className="text-2xl font-extrabold tracking-tighter text-[#ff007f] uppercase">UPLINK CRASHED</h3>
                    <p className="text-xs text-white/60 max-w-[240px]">You collided with the boundary grid or self-intersected.</p>
                    <button
                      onClick={startGame}
                      className="px-6 py-3 rounded-full bg-[#ff007f] text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform duration-200"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Re-Establish Connection</span>
                    </button>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl font-extrabold tracking-[0.1em] text-white/40 uppercase">TERMINAL SHUTDOWN</h3>
                    <p className="text-xs text-white/60 max-w-[240px]">Keep the interface lively. Direct the node uplink.</p>
                    <button
                      onClick={startGame}
                      className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#8a2be2] text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform duration-200"
                    >
                      <Play className="w-4 h-4" />
                      <span>Launch Interface</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* On-screen Direction controls for Mobile / Touch */}
          <div className="grid grid-cols-3 gap-2 w-36 mt-2">
            <div />
            <button
              onClick={() => handleMobileDir("UP")}
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 active:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
            >
              ▲
            </button>
            <div />
            <button
              onClick={() => handleMobileDir("LEFT")}
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 active:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
            >
              ◀
            </button>
            <div className="w-10 h-10 flex items-center justify-center text-xs opacity-25">🎮</div>
            <button
              onClick={() => handleMobileDir("RIGHT")}
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 active:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
            >
              ▶
            </button>
            <div />
            <button
              onClick={() => handleMobileDir("DOWN")}
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 active:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
            >
              ▼
            </button>
          </div>
        </div>

        {/* Right Side: Message & Navigation */}
        <div className="flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left gap-6 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.3em] text-[#ff007f]">
              System Event // Code 404
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase leading-none">
              LOST IN THE <br />
              <span className="text-white/40 italic font-normal">DOM TREE</span>
            </h1>
            <p className="text-sm md:text-base text-white/60 max-w-md leading-relaxed mt-2">
              This node has detached from the parent tree. While we re-route your transmission uplink back home, direct the glowing cursor to score!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-4 pt-2 justify-center lg:justify-start"
          >
            <Link
              href="/"
              className="
                inline-flex items-center gap-2 px-8 py-4 rounded-2xl
                bg-white text-black font-bold text-xs uppercase tracking-widest
                hover:bg-gradient-to-r hover:from-[#00f0ff] hover:to-[#8a2be2] hover:text-white
                active:scale-95 transition-all duration-300 cursor-pointer
              "
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
