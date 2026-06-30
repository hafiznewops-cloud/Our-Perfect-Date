import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  type: 'heart' | 'petal' | 'sparkle';
  color: string;
  opacity: number;
  fadeSpeed: number;
}

export default function FloatingHearts() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const maxParticles = 65; // Balanced for aesthetics and CPU performance

    // Handle Resize using ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        canvas.width = width;
        canvas.height = height;
      }
    });

    // Observe body or parent container
    resizeObserver.observe(document.body);

    const colors = {
      heart: [
        'rgba(244, 63, 94, ',  // rose-500
        'rgba(251, 113, 133, ', // rose-400
        'rgba(253, 164, 175, ', // rose-300
        'rgba(236, 72, 153, ',  // pink-500
        'rgba(244, 114, 182, ', // pink-400
      ],
      petal: [
        'rgba(255, 192, 203, ', // light pink
        'rgba(255, 241, 242, ', // rose-50
        'rgba(253, 224, 233, ', // petal pink
        'rgba(245, 208, 254, ', // lavender pink
      ],
      sparkle: [
        'rgba(254, 240, 138, ', // yellow-200
        'rgba(255, 255, 255, ', // white
        'rgba(253, 186, 116, ', // orange-300
      ]
    };

    function createParticle(initAtBottom = false): Particle {
      const typeRand = Math.random();
      let type: 'heart' | 'petal' | 'sparkle' = 'heart';
      if (typeRand < 0.4) {
        type = 'heart';
      } else if (typeRand < 0.8) {
        type = 'petal';
      } else {
        type = 'sparkle';
      }

      const list = colors[type];
      const baseColor = list[Math.floor(Math.random() * list.length)];
      const size = type === 'heart' 
        ? Math.random() * 12 + 6 
        : type === 'petal' 
          ? Math.random() * 10 + 5 
          : Math.random() * 4 + 2;

      return {
        x: Math.random() * canvas.width,
        y: initAtBottom ? canvas.height + 20 : Math.random() * canvas.height,
        size,
        speedY: type === 'sparkle' 
          ? -(Math.random() * 0.4 + 0.1) 
          : -(Math.random() * 0.8 + 0.4),
        speedX: Math.random() * 0.6 - 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() * 0.02 - 0.01),
        type,
        color: baseColor,
        opacity: Math.random() * 0.5 + 0.2,
        fadeSpeed: Math.random() * 0.002 + 0.0005,
      };
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(false));
    }

    function drawHeart(c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, rotation: number, opacity: number) {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.beginPath();
      
      // Heart shape math
      const topCurveHeight = size * 0.3;
      c.moveTo(0, size * 0.35);
      // Left side
      c.bezierCurveTo(-size / 2, -topCurveHeight, -size, topCurveHeight, 0, size);
      // Right side
      c.bezierCurveTo(size, topCurveHeight, size / 2, -topCurveHeight, 0, size * 0.35);
      
      c.closePath();
      c.fillStyle = color + opacity + ')';
      c.fill();
      c.restore();
    }

    function drawPetal(c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, rotation: number, opacity: number) {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.beginPath();
      // Organic petal curve shape
      c.moveTo(0, 0);
      c.quadraticCurveTo(-size * 0.5, size * 0.5, 0, size);
      c.quadraticCurveTo(size * 0.5, size * 0.5, 0, 0);
      c.closePath();
      c.fillStyle = color + opacity + ')';
      c.fill();
      c.restore();
    }

    function drawSparkle(c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number) {
      c.save();
      c.beginPath();
      // Four-pointed star sparkle
      for (let i = 0; i < 4; i++) {
        c.moveTo(x, y);
        const angle = (i * Math.PI) / 2;
        const targetX = x + Math.cos(angle) * size * 2;
        const targetY = y + Math.sin(angle) * size * 2;
        c.lineTo(targetX, targetY);
      }
      c.strokeStyle = color + opacity + ')';
      c.lineWidth = 1;
      c.stroke();
      c.restore();
    }

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y / 30) * 0.15; // Gentle sway
        p.rotation += p.rotationSpeed;

        // Wrap around sides, recreate when leaving top
        if (p.x < -20) p.x = canvas.width + 10;
        if (p.x > canvas.width + 20) p.x = -10;

        if (p.y < -20) {
          particles[i] = createParticle(true);
          continue;
        }

        // Draw based on type
        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.color, p.rotation, p.opacity);
        } else if (p.type === 'petal') {
          drawPetal(ctx, p.x, p.y, p.size, p.color, p.rotation, p.opacity);
        } else {
          drawSparkle(ctx, p.x, p.y, p.size, p.color, p.opacity);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      id="floating-hearts-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 w-full h-full opacity-70"
    />
  );
}
