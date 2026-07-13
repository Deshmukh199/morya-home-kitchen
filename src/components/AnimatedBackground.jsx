import { useEffect, useRef } from 'react';

const FOOD_EMOJIS = [
  '🍛', '🥘', '🌶️', '🫓', '🍲', '🥣', '🪷', '🏵️',
  '🥥', '🍚', '🌿', '🍋', '🫚', '🧅', '🍅', '🥭',
  '🪔', '✨', '🌸', '🪻'
];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export default function AnimatedBackground() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animFrameRef = useRef(null);
  const blobsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight || window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    // Create floating food particles
    const PARTICLE_COUNT = 28;
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => ({
      emoji: FOOD_EMOJIS[Math.floor(Math.random() * FOOD_EMOJIS.length)],
      x: randomBetween(0, canvas.width),
      y: randomBetween(0, canvas.height),
      size: randomBetween(18, 38),
      speedX: randomBetween(-0.3, 0.3),
      speedY: randomBetween(-0.4, -0.1),
      bouncePhase: randomBetween(0, Math.PI * 2),
      bounceSpeed: randomBetween(0.008, 0.025),
      bounceAmp: randomBetween(15, 45),
      rotateSpeed: randomBetween(-0.01, 0.01),
      rotation: randomBetween(0, Math.PI * 2),
      opacity: randomBetween(0.15, 0.35),
      pulsePhase: randomBetween(0, Math.PI * 2),
      pulseSpeed: randomBetween(0.01, 0.03),
    }));

    // Create gradient blobs
    blobsRef.current = [
      { x: 0.15, y: 0.2, radius: 350, color1: 'rgba(255, 153, 51, 0.08)', color2: 'rgba(255, 153, 51, 0)', phase: 0, speed: 0.003 },
      { x: 0.85, y: 0.3, radius: 300, color1: 'rgba(178, 43, 29, 0.06)', color2: 'rgba(178, 43, 29, 0)', phase: 1, speed: 0.004 },
      { x: 0.5, y: 0.6, radius: 400, color1: 'rgba(255, 183, 122, 0.07)', color2: 'rgba(255, 183, 122, 0)', phase: 2, speed: 0.002 },
      { x: 0.3, y: 0.8, radius: 280, color1: 'rgba(143, 78, 0, 0.05)', color2: 'rgba(143, 78, 0, 0)', phase: 3, speed: 0.005 },
      { x: 0.75, y: 0.75, radius: 320, color1: 'rgba(230, 229, 185, 0.08)', color2: 'rgba(230, 229, 185, 0)', phase: 4, speed: 0.003 },
    ];

    let time = 0;

    function animate() {
      time++;
      canvas.height = Math.max(document.documentElement.scrollHeight, window.innerHeight);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw gradient blobs
      blobsRef.current.forEach(blob => {
        const bx = blob.x * canvas.width + Math.sin(time * blob.speed + blob.phase) * 60;
        const by = blob.y * canvas.height + Math.cos(time * blob.speed * 0.7 + blob.phase) * 40;
        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, blob.radius);
        grad.addColorStop(0, blob.color1);
        grad.addColorStop(1, blob.color2);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, by, blob.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw food particles
      particlesRef.current.forEach(p => {
        p.bouncePhase += p.bounceSpeed;
        p.pulsePhase += p.pulseSpeed;
        p.rotation += p.rotateSpeed;

        // Bounce motion
        const bounceY = Math.sin(p.bouncePhase) * p.bounceAmp;
        const bounceX = Math.cos(p.bouncePhase * 0.7) * (p.bounceAmp * 0.4);

        // Drift
        p.x += p.speedX;
        p.y += p.speedY;

        // Pulse scale
        const pulse = 1 + Math.sin(p.pulsePhase) * 0.15;

        const drawX = p.x + bounceX;
        const drawY = p.y + bounceY;

        // Wrap around
        if (drawX < -50) p.x = canvas.width + 50;
        if (drawX > canvas.width + 50) p.x = -50;
        if (drawY < -50) p.y = canvas.height + 50;
        if (drawY > canvas.height + 50) p.y = -50;

        ctx.save();
        ctx.globalAlpha = p.opacity + Math.sin(p.pulsePhase) * 0.05;
        ctx.translate(drawX, drawY);
        ctx.rotate(p.rotation);
        ctx.scale(pulse, pulse);
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.emoji, 0, 0);
        ctx.restore();
      });

      animFrameRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <>
      {/* Warm Maharashtrian gradient base */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          background: `
            radial-gradient(ellipse 80% 60% at 20% 10%, rgba(255,153,51,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 70% 50% at 80% 20%, rgba(178,43,29,0.08) 0%, transparent 55%),
            radial-gradient(ellipse 90% 70% at 50% 90%, rgba(255,220,194,0.1) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 10% 70%, rgba(230,229,185,0.08) 0%, transparent 50%),
            linear-gradient(180deg, #fff8f5 0%, #fff3eb 30%, #fff8f5 60%, #fffbf7 100%)
          `,
        }}
      />
      {/* Animated canvas with food particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
      />
      {/* Decorative CSS animated elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
        {/* Rangoli-inspired spinning circles */}
        <div className="absolute top-[10%] left-[5%] w-24 h-24 rounded-full border-2 border-primary-container/10 animate-3d-spin" />
        <div className="absolute top-[30%] right-[8%] w-16 h-16 rounded-full border-2 border-secondary/10 animate-3d-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
        <div className="absolute bottom-[20%] left-[12%] w-20 h-20 rounded-full border-2 border-tertiary/10 animate-3d-spin" style={{ animationDuration: '10s' }} />

        {/* Floating warm dots */}
        <div className="absolute top-[15%] right-[20%] w-3 h-3 rounded-full bg-primary-container/20 animate-3d-bounce" />
        <div className="absolute top-[50%] left-[25%] w-4 h-4 rounded-full bg-secondary-container/15 animate-3d-bounce" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[70%] right-[30%] w-2.5 h-2.5 rounded-full bg-primary/15 animate-3d-float" />
        <div className="absolute top-[40%] left-[80%] w-3.5 h-3.5 rounded-full bg-tertiary-container/20 animate-3d-swing" />
        <div className="absolute bottom-[35%] right-[15%] w-3 h-3 rounded-full bg-primary-fixed-dim/25 animate-3d-pulse" />

        {/* Diamond shapes (kolam/rangoli pattern inspired) */}
        <div className="absolute top-[25%] left-[45%] w-6 h-6 bg-primary-container/8 rotate-45 animate-3d-tilt" />
        <div className="absolute top-[60%] right-[40%] w-5 h-5 bg-secondary/6 rotate-45 animate-3d-tilt" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[15%] left-[60%] w-4 h-4 bg-tertiary/8 rotate-45 animate-3d-swing" style={{ animationDelay: '2s' }} />
      </div>
    </>
  );
}
