import { useMemo } from "react";

interface HeartConfig {
  id: number;
  left: string;
  size: number;
  duration: number;
  swayDuration: number;
  delay: number;
  color: string;
  emoji: string;
}

export function FloatingHearts() {
  const hearts = useMemo<HeartConfig[]>(() => {
    const colors = [
      "oklch(0.72 0.12 10 / 0.6)",
      "oklch(0.80 0.08 10 / 0.5)",
      "oklch(0.62 0.12 10 / 0.55)",
      "oklch(0.85 0.06 18 / 0.5)",
      "oklch(0.68 0.14 5 / 0.45)",
    ];
    const emojis = ["♥", "❤", "💕", "💗", "💖", "💓"];
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${(i * 5 + Math.floor(i * 3.7)) % 100}%`,
      size: 12 + (i % 5) * 8,
      duration: 8 + (i % 7) * 2,
      swayDuration: 3 + (i % 4),
      delay: -(i * 1.3),
      color: colors[i % colors.length],
      emoji: emojis[i % emojis.length],
    }));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Glowing rings */}
      <div
        className="glow-ring absolute rounded-full border-2 border-primary/20"
        style={{
          width: "400px",
          height: "400px",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />
      <div
        className="glow-ring absolute rounded-full border border-primary/10"
        style={{
          width: "700px",
          height: "700px",
          top: "5%",
          left: "50%",
          transform: "translateX(-50%)",
          animationDelay: "1.5s",
        }}
      />

      {/* Floating hearts */}
      {hearts.map((h) => (
        <span
          key={h.id}
          className="float-heart select-none"
          style={{
            left: h.left,
            bottom: "-50px",
            fontSize: `${h.size}px`,
            color: h.color,
            animationDuration: `${h.duration}s, ${h.swayDuration}s`,
            animationDelay: `${h.delay}s, ${h.delay * 0.5}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
