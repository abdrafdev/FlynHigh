import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import heroImage from "@/assets/hero-centerpiece.jpg";

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; hue: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        hue: [280, 160, 250][Math.floor(Math.random() * 3)],
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, ${p.alpha})`;
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, ${p.alpha * 0.1})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />;
}

export default function HeroSection() {
  return (
    <section className="noise-bg relative flex min-h-screen items-center justify-center overflow-hidden">
      <ParticleField />

      {/* Radial glow backgrounds */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute left-1/4 top-1/3 h-[300px] w-[300px] rounded-full bg-neon-green/8 blur-[100px]" />
      <div className="absolute right-1/4 bottom-1/3 h-[250px] w-[250px] rounded-full bg-neon-blue/8 blur-[100px]" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center">
        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <img
            src={heroImage}
            alt="Premium glass bong with neon glow"
            width={500}
            height={375}
            className="relative z-10 max-w-[280px] drop-shadow-2xl sm:max-w-[400px] md:max-w-[500px]"
          />
          {/* Glow under image */}
          <div className="absolute bottom-0 left-1/2 h-20 w-3/4 -translate-x-1/2 rounded-full bg-primary/30 blur-[60px]" />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-4"
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Premium Lifestyle Experience
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl md:text-7xl">
            ELEVATE YOUR{" "}
            <span className="text-glow-purple text-primary">RITUAL</span>
          </h1>
          <p className="mx-auto max-w-md text-lg text-muted-foreground">
            Curated tools for the modern explorer. Where craftsmanship meets consciousness.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex gap-4"
        >
          <a
            href="#categories"
            className="glow-purple rounded-full bg-primary px-8 py-3 font-display text-sm font-semibold tracking-wider text-primary-foreground transition-all hover:scale-105"
          >
            ENTER EXPERIENCE
          </a>
          <a
            href="#products"
            className="glass animate-border-glow rounded-full border px-8 py-3 font-display text-sm font-semibold tracking-wider text-foreground transition-all hover:scale-105"
          >
            SHOP NOW
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-10 w-6 rounded-full border border-muted-foreground/30 p-1"
          >
            <div className="h-2 w-full rounded-full bg-primary/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
