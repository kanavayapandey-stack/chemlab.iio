import { useMemo } from "react";

interface AtomModelProps {
  protons: number;
  neutrons: number;
  electrons: number[];
  size?: number;
  className?: string;
}

export default function AtomModel({ protons, neutrons, electrons, size = 240, className = "" }: AtomModelProps) {
  const orbits = useMemo(() => {
    return electrons.map((count, shellIndex) => {
      const radius = 40 + shellIndex * 28;
      const electronPositions = Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * 360;
        return angle;
      });
      return { radius, electrons: electronPositions, shellIndex };
    });
  }, [electrons]);

  const nucleusSize = Math.min(24 + protons * 0.5, 40);

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Orbits */}
        {orbits.map((orbit, i) => (
          <g key={i}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={orbit.radius}
              fill="none"
              stroke="hsl(185 100% 50% / 0.15)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            {/* Electrons */}
            {orbit.electrons.map((angle, j) => (
              <g key={j} style={{ animation: `orbit-spin ${3 + i * 1.5}s linear infinite` }} transform={`rotate(0 ${size / 2} ${size / 2})`}>
                <circle
                  cx={size / 2 + orbit.radius * Math.cos((angle * Math.PI) / 180)}
                  cy={size / 2 + orbit.radius * Math.sin((angle * Math.PI) / 180)}
                  r="4"
                  fill="hsl(185 100% 50%)"
                  style={{
                    filter: "drop-shadow(0 0 4px hsl(185 100% 50%))",
                    animation: `orbit-spin ${3 + i * 1.5}s linear infinite`,
                    transformOrigin: `${size / 2}px ${size / 2}px`,
                  }}
                />
              </g>
            ))}
          </g>
        ))}

        {/* Nucleus glow */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={nucleusSize + 8}
          fill="hsl(20 100% 60% / 0.15)"
          style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
        />

        {/* Nucleus */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={nucleusSize}
          fill="url(#nucleusGradient)"
          stroke="hsl(20 100% 60% / 0.5)"
          strokeWidth="1"
        />

        {/* Nucleus label */}
        <text
          x={size / 2}
          y={size / 2 - 4}
          textAnchor="middle"
          fill="hsl(0 0% 100%)"
          fontSize="9"
          fontWeight="bold"
          fontFamily="Orbitron"
        >
          {protons}p⁺
        </text>
        <text
          x={size / 2}
          y={size / 2 + 8}
          textAnchor="middle"
          fill="hsl(0 0% 80%)"
          fontSize="8"
          fontFamily="Orbitron"
        >
          {neutrons}n⁰
        </text>

        <defs>
          <radialGradient id="nucleusGradient">
            <stop offset="0%" stopColor="hsl(20 100% 70%)" />
            <stop offset="100%" stopColor="hsl(20 100% 40%)" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
