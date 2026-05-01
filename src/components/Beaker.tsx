import { useEffect, useState } from "react";

interface BeakerProps {
  liquidColor: string;
  fillLevel: number; // 0-100
  bubbles?: boolean;
  steam?: boolean;
  glow?: boolean;
  label?: string;
  className?: string;
}

export default function BeakerComponent({ liquidColor, fillLevel, bubbles, steam, glow, label, className = "" }: BeakerProps) {
  const [bubblesArr, setBubblesArr] = useState<{ id: number; x: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    if (bubbles) {
      const arr = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        x: 15 + Math.random() * 70,
        size: 4 + Math.random() * 8,
        delay: Math.random() * 2,
      }));
      setBubblesArr(arr);
    } else {
      setBubblesArr([]);
    }
  }, [bubbles]);

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Steam */}
      {steam && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-1">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-2 h-8 rounded-full opacity-40"
              style={{
                background: "linear-gradient(to top, hsl(0 0% 80% / 0.4), transparent)",
                animation: `float ${1.5 + i * 0.3}s ease-in-out infinite`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Beaker body */}
      <div
        className="relative w-28 h-40 rounded-b-2xl border-2 overflow-hidden transition-all duration-500"
        style={{
          borderColor: glow ? liquidColor : "hsl(185 100% 50% / 0.2)",
          boxShadow: glow ? `0 0 20px ${liquidColor}40, 0 0 40px ${liquidColor}20` : "none",
        }}
      >
        {/* Liquid */}
        <div
          className="absolute bottom-0 left-0 right-0 transition-all duration-1000 ease-out"
          style={{
            height: `${fillLevel}%`,
            background: `linear-gradient(to top, ${liquidColor}, ${liquidColor}CC)`,
            boxShadow: glow ? `inset 0 0 20px ${liquidColor}60` : "none",
          }}
        >
          {/* Wave effect */}
          <div
            className="absolute top-0 left-0 right-0 h-3"
            style={{
              background: `linear-gradient(to bottom, ${liquidColor}00, ${liquidColor}40)`,
              borderRadius: "0 0 50% 50%",
              animation: "float 2s ease-in-out infinite",
            }}
          />
        </div>

        {/* Bubbles */}
        {bubblesArr.map(b => (
          <div
            key={b.id}
            className="bubble"
            style={{
              left: `${b.x}%`,
              bottom: "10%",
              width: b.size,
              height: b.size,
              background: `${liquidColor}60`,
              animationDelay: `${b.delay}s`,
              animationDuration: `${1.5 + Math.random()}s`,
            }}
          />
        ))}

        {/* Glass shine */}
        <div className="absolute top-0 left-1 w-2 h-full bg-gradient-to-b from-foreground/10 to-transparent rounded-full" />
      </div>

      {/* Beaker rim */}
      <div className="w-32 h-2 -mt-0.5 rounded-t border-x-2 border-t-2" style={{ borderColor: "hsl(185 100% 50% / 0.3)" }} />

      {/* Label */}
      {label && (
        <span className="mt-2 text-xs font-medium text-muted-foreground">{label}</span>
      )}
    </div>
  );
}
