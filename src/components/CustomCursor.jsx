import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "../styles/cursor.css";
import { initMagneticButtons } from "../utils/magnetic";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    let pos = {
      x: mouse.x,
      y: mouse.y,
    };

    const particles = [];

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
    });

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    const move = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      particles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 4 + 2,
        alpha: 1,
      });

      if (particles.length > 40) particles.shift();

      initMagneticButtons();
    };

    window.addEventListener("mousemove", move);

    function animate() {

      requestAnimationFrame(animate);

      pos.x += (mouse.x - pos.x) * 0.18;
      pos.y += (mouse.y - pos.y) * 0.18;

      const dx = mouse.x - pos.x;
      const dy = mouse.y - pos.y;

      const speed = Math.sqrt(dx * dx + dy * dy);

      const angle = Math.atan2(dy, dx) * 180 / Math.PI;

      gsap.set(cursor, {
        x: pos.x,
        y: pos.y,
        rotation: angle,
        scaleX: 1 + Math.min(speed / 70, 0.8),
        scaleY: 1 - Math.min(speed / 220, 0.3),
      });

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {

        p.x += p.vx;
        p.y += p.vy;

        p.alpha -= 0.02;

        p.size *= 0.985;

        ctx.beginPath();

        ctx.fillStyle = `rgba(255,244,230,${p.alpha})`;

        ctx.shadowBlur = 20;

        ctx.shadowColor = "#D4AF37";

        ctx.arc(
          p.x,
          p.y,
          p.size,
          0,
          Math.PI * 2
        );

        ctx.fill();

        if (p.alpha <= 0) {
          particles.splice(i, 1);
        }

      });

    }

    animate();

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      <canvas className="cursor-canvas" ref={canvasRef}></canvas>

      <div
        ref={cursorRef}
        className="custom-cursor"
      ></div>
    </>
  );
}