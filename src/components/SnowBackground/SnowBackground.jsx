import { useEffect, useRef } from "react";
import "./SnowBackground.css";

const SnowBackground = ({ theme = "dark" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle generator matching reference image: crisp tiny flakes + soft blurred bokeh circles
    const particleCount = Math.floor(Math.min(width, 1920) / 9); // Responsive density ~120-180 particles
    const particles = Array.from({ length: particleCount }, () => {
      const isBokeh = Math.random() < 0.35; // 35% out-of-focus soft background bokeh particles
      const radius = isBokeh
        ? 3 + Math.random() * 6 // 3px to 9px soft circles
        : 0.8 + Math.random() * 2; // 0.8px to 2.8px crisp flakes

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        isBokeh,
        opacity: isBokeh ? 0.08 + Math.random() * 0.22 : 0.25 + Math.random() * 0.55,
        speedY: isBokeh ? 0.15 + Math.random() * 0.35 : 0.3 + Math.random() * 0.7, // Layered speed for depth parallax
        swayAmp: 0.2 + Math.random() * 0.8,
        swaySpeed: 0.008 + Math.random() * 0.015,
        swayAngle: Math.random() * Math.PI * 2,
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Don't render snow in light mode unless subtle effect is desired
      if (theme === "dark") {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          // Update position
          p.y += p.speedY;
          p.swayAngle += p.swaySpeed;
          p.x += Math.sin(p.swayAngle) * p.swayAmp;

          // Wrap around canvas bounds gracefully
          if (p.y > height + p.radius) {
            p.y = -p.radius;
            p.x = Math.random() * width;
          }
          if (p.x > width + p.radius) {
            p.x = -p.radius;
          } else if (p.x < -p.radius) {
            p.x = width + p.radius;
          }

          // Draw particle
          ctx.beginPath();
          if (p.isBokeh) {
            // Soft out-of-focus radial glow gradient like reference image
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            grad.addColorStop(0, `rgba(255, 255, 255, ${p.opacity})`);
            grad.addColorStop(0.4, `rgba(255, 255, 255, ${p.opacity * 0.5})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = grad;
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Crisp, defined snow dot
            ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="snow-canvas" />;
};

export default SnowBackground;
