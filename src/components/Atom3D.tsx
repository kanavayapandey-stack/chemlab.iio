import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Html } from "@react-three/drei";
import * as THREE from "three";

interface Atom3DProps {
  protons: number;
  neutrons: number;
  electrons: number[];
}

function Nucleus({ protons, neutrons }: { protons: number; neutrons: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const total = Math.min(protons + neutrons, 40); // limit particles for perf

  const particles = useMemo(() => {
    const pts: { pos: [number, number, number]; isProton: boolean }[] = [];
    const radius = 0.15 + total * 0.012;
    for (let i = 0; i < total; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = radius * (0.6 + Math.random() * 0.4);
      pts.push({
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ],
        isProton: i < protons,
      });
    }
    return pts;
  }, [protons, neutrons, total]);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.3;
  });

  return (
    <group ref={groupRef}>
      {/* Glow */}
      <Sphere args={[0.15 + total * 0.015, 16, 16]}>
        <meshBasicMaterial color="#ff6b35" transparent opacity={0.15} />
      </Sphere>
      {particles.map((p, i) => (
        <Sphere key={i} args={[0.06, 8, 8]} position={p.pos}>
          <meshStandardMaterial
            color={p.isProton ? "#ff6b35" : "#6b9fff"}
            emissive={p.isProton ? "#ff4500" : "#3366cc"}
            emissiveIntensity={0.3}
          />
        </Sphere>
      ))}
    </group>
  );
}

function ElectronShell({ shellIndex, electronCount, totalShells }: { shellIndex: number; electronCount: number; totalShells: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const radius = 0.8 + shellIndex * 0.6;
  const speed = 1.5 / (shellIndex + 1);

  const electronPositions = useMemo(() => {
    return Array.from({ length: electronCount }, (_, i) => {
      const angle = (i / electronCount) * Math.PI * 2;
      return angle;
    });
  }, [electronCount]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed;
      groupRef.current.rotation.x = (shellIndex * 0.4) - (totalShells * 0.2);
    }
  });

  return (
    <group ref={groupRef} rotation={[shellIndex * 0.5, 0, shellIndex * 0.3]}>
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.005, 8, 64]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.2} />
      </mesh>

      {/* Electrons */}
      {electronPositions.map((angle, i) => {
        const x = radius * Math.cos(angle);
        const z = radius * Math.sin(angle);
        return (
          <group key={i} position={[x, 0, z]}>
            {/* Electron glow */}
            <Sphere args={[0.06, 8, 8]}>
              <meshBasicMaterial color="#00f0ff" transparent opacity={0.3} />
            </Sphere>
            {/* Electron core */}
            <Sphere args={[0.035, 8, 8]}>
              <meshStandardMaterial
                color="#00f0ff"
                emissive="#00f0ff"
                emissiveIntensity={1}
              />
            </Sphere>
          </group>
        );
      })}
    </group>
  );
}

function AtomScene({ protons, neutrons, electrons }: Atom3DProps) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-5, -3, 3]} intensity={0.5} color="#00f0ff" />

      <Nucleus protons={protons} neutrons={neutrons} />

      {electrons.map((count, i) => (
        <ElectronShell key={i} shellIndex={i} electronCount={count} totalShells={electrons.length} />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={2}
        maxDistance={8}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export default function Atom3D({ protons, neutrons, electrons }: Atom3DProps) {
  return (
    <div className="w-full h-full min-h-[300px] rounded-xl overflow-hidden relative">
      <Canvas camera={{ position: [0, 1.5, 4], fov: 50 }} style={{ background: "transparent" }}>
        <AtomScene protons={protons} neutrons={neutrons} electrons={electrons} />
      </Canvas>
      <div className="absolute bottom-2 left-2 text-[10px] text-muted-foreground/50 font-display">
        Drag to rotate • Scroll to zoom
      </div>
    </div>
  );
}
