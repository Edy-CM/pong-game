import React, { useRef, useEffect } from 'react';
import { Ball } from '../logic/Ball';
import { Paddle } from '../logic/Padle';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;

function GameCanvas({ onScoreChange }) {
    const canvasRef = useRef(null);
    const score = useRef({ player1: 0, player2: 0 });

    // Referencias para el estado del juego que no necesita re-renderizar
    const gameModel = useRef({
        ball: new Ball(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 10, 2, 2), // Slower ball
        player1: new Paddle(10, CANVAS_HEIGHT / 2 - 50, 20, 100, 10),
        player2: new Paddle(CANVAS_WIDTH - 30, CANVAS_HEIGHT / 2 - 50, 20, 100, 10),
        keysPressed: {},
    });

    // Manejo de eventos de teclado
    useEffect(() => {
        const handleKeyDown = (e) => {
            const current = gameModel.current;
            current.keysPressed[e.key] = true;
        };
        const handleKeyUp = (e) => {
            const current = gameModel.current;
            current.keysPressed[e.key] = false;
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    // Bucle principal del juego
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const gameLoop = () => {
            const model = gameModel.current;
            const { ball, player1, player2, keysPressed } = model;

            // 1. Limpiar canvas y establecer fondo
            ctx.fillStyle = '#001f3f'; // Azul oscuro
            ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);


            // 2. Actualizar posición de paletas
            if (keysPressed['w']) player1.moveUp();
            if (keysPressed['s']) player1.moveDown();
            if (keysPressed['ArrowUp']) player2.moveUp();
            if (keysPressed['ArrowDown']) player2.moveDown();
            
            // Mantener paletas dentro de los límites
            player1.y = Math.max(0, Math.min(player1.y, CANVAS_HEIGHT - player1.height));
            player2.y = Math.max(0, Math.min(player2.y, CANVAS_HEIGHT - player2.height));

            // 3. Actualizar posición de la pelota
            ball.move();

            // 4. Comprobar colisiones
            // Colisión con bordes superior/inferior
            if (ball.y - ball.radius < 0 || ball.y + ball.radius > CANVAS_HEIGHT) {
                ball.dy = -ball.dy;
            }

            // Colisión con paletas
            ball.checkCollision(player1);
            ball.checkCollision(player2);

            // Comprobar si alguien anotó
            if (ball.x - ball.radius < 0) { // Punto para jugador 2
                score.current.player2++;
                onScoreChange({ ...score.current });
                ball.reset(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
            } else if (ball.x + ball.radius > CANVAS_WIDTH) { // Punto para jugador 1
                score.current.player1++;
                onScoreChange({ ...score.current });
                ball.reset(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
            }

            // 5. Dibujar todo con los nuevos colores
            // Dibujar la pelota
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#39FF14'; // Verde neón
            ctx.fill();
            ctx.closePath();

            // Dibujar las paletas
            ctx.fillStyle = '#FF007F'; // Rosa brillante
            ctx.fillRect(player1.x, player1.y, player1.width, player1.height);
            ctx.fillRect(player2.x, player2.y, player2.width, player2.height);


            animationFrameId = requestAnimationFrame(gameLoop);
        };

        gameLoop();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [onScoreChange]); // Se ejecuta solo una vez

    return (
        <div>
            <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                className="game-canvas"
            />
        </div>
    );
}

export default GameCanvas;