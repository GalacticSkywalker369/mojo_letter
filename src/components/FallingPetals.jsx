
import { useEffect, useRef } from "react";
import "./FallingPetals.css";

const COLORS = [
  "rgba(232, 197, 200, 0.75)",
  "rgba(245, 113, 190, 0.85)",
  "rgba(246, 233, 235, 0.85)",
  "#e064a4",
];

class Petal {
  constructor(width, height) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;

    this.size = 5 + Math.random() * 8;
    this.speedY = 0.6 + Math.random() * 1.2;
    this.speedX = (Math.random() - 0.5) * 1.2;

    this.rotation = Math.random() * 360;
    this.rotationSpeed = (Math.random() - 0.5) * 1.5;

    this.swayAngle = Math.random() * Math.PI * 2;
    this.swaySpeed = 0.02 + Math.random() * 0.03;

    this.color = COLORS[
      Math.floor(Math.random() * COLORS.length)
    ];

    this.isDust = Math.random() > 0.75;
  }

  update(width, height) {
    // Gentle sideways movement
    this.swayAngle += this.swaySpeed;
    this.x += this.speedX + Math.sin(this.swayAngle) * 0.6;

    // Falling movement
    this.y += this.speedY;

    // Rotation
    this.rotation += this.rotationSpeed;

    // Return to the top when the petal reaches the bottom
    if (this.y > height + 30) {
      this.y = -20;
      this.x = Math.random() * width;
    }

    // Keep petals inside the horizontal boundaries
    if (this.x > width + 30) this.x = -20;
    if (this.x < -30) this.x = width + 20;
  }

  draw(ctx) {
    ctx.save();

    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);

    if (this.isDust) {
      // Small, glowing dust particles
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(212, 163, 115, 0.45)";
      ctx.fill();
    } else {
      // Curved petal shape
      ctx.beginPath();
      ctx.moveTo(0, -this.size);

      ctx.bezierCurveTo(
        this.size * 0.7,
        -this.size * 0.6,
        this.size * 0.8,
        this.size * 0.7,
        0,
        this.size
      );

      ctx.bezierCurveTo(
        -this.size * 0.8,
        this.size * 0.7,
        -this.size * 0.7,
        -this.size * 0.6,
        0,
        -this.size
      );

      ctx.fillStyle = this.color;
      ctx.fill();
    }

    ctx.restore();
  }
}

export default function FallingPetals({ count = 28 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width;
    let height;
    let animationId;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    const petals = Array.from(
      { length: count },
      () => new Petal(width, height)
    );

    function animate() {
      ctx.clearRect(0, 0, width, height);

      petals.forEach((petal) => {
        petal.update(width, height);
        petal.draw(ctx);
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="falling-petals"
      aria-hidden="true"
    />
  );
}
