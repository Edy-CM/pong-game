export class Ball {
    constructor(x, y, radius, dx, dy) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.dx = dx;
        this.dy = dy;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'red';
        ctx.fill();
        ctx.closePath();
    }

    move() {
        this.x += this.dx;
        this.y += this.dy;
    }

    checkCollision(paddle) {
        // Detección de colisión simple basada en AABB (Axis-Aligned Bounding Box)
        if (
            this.x > paddle.x &&
            this.x < paddle.x + paddle.width &&
            this.y > paddle.y &&
            this.y < paddle.y + paddle.height
        ) {
            this.dx = -this.dx;
        }
    }

    reset(x, y) {
        this.x = x;
        this.y = y;
        // Invertir dirección para el siguiente saque
        this.dx = -this.dx;
        this.dy = (Math.random() > 0.5 ? 1 : -1) * 5; // Dirección Y aleatoria
    }
}
