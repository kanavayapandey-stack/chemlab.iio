import { useState } from "react";
import { elements } from "@/data/elements";
import Atom3D from "@/components/Atom3D";
import { Minus, Plus } from "lucide-react";

export default function AtomExplorer() {
  const [protons, setProtons] = useState(6);
  const [neutrons, setNeutrons] = useState(6);
  const [electronShells, setElectronShells] = useState<number[]>([2, 4]);
  const [mode, setMode] = useState<"explore" | "build">("explore");

  const matchedElement = elements.find(e => e.number === protons);
  const totalElectrons = electronShells.reduce((a, b) => a + b, 0);
  const charge = protons - totalElectrons;

  const adjustShellElectron = (shellIdx: number, delta: number) => {
    setElectronShells(prev => {
      const next = [...prev];
      const maxForShell = shellIdx === 0 ? 2 : shellIdx === 1 ? 8 : shellIdx === 2 ? 18 : 32;
      next[shellIdx] = Math.max(0, Math.min(maxForShell, (next[shellIdx] || 0) + delta));
      while (next.length > 1 && next[next.length - 1] === 0) next.pop();
      return next;
    });
  };

  const addShell = () => {
    if (electronShells.length < 7) {
      setElectronShells(prev => [...prev, 1]);
    }
  };

  const selectElement = (num: number) => {
    const el = elements.find(e => e.number === num);
    if (el) {
      setProtons(el.number);
      setNeutrons(Math.round(el.mass) - el.number);
      setElectronShells([...el.electrons]);
    }
  };

  // Show first 36 elements for quick select in explore mode
  const quickElements = elements.filter(e => e.number <= 36);

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="font-display text-2xl tracking-wider neon-text mb-2">Atom Explorer ⚛️</h1>
        <p className="text-sm text-muted-foreground mb-6">Interactive 3D atom — drag to rotate, scroll to zoom</p>

        {/* Mode toggle */}
        <div className="flex gap-2 mb-6">
          {(["explore", "build"] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-lg font-display text-xs tracking-wider transition-all duration-300 ${
                mode === m ? "bg-primary/15 text-primary neon-glow" : "glass-panel text-muted-foreground"
              }`}
            >
              {m === "explore" ? "Explore Elements" : "Build Your Atom"}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* 3D Atom */}
          <div className="glass-panel p-2 aspect-square md:aspect-auto md:h-[500px]">
            <Atom3D protons={protons} neutrons={neutrons} electrons={electronShells} />
          </div>

          {/* Controls */}
          <div className="space-y-4">
            {/* Element info header */}
            <div className="glass-panel p-4 text-center">
              {matchedElement ? (
                <div className="animate-fade-in">
                  <div className="text-4xl font-display font-bold" style={{ color: matchedElement.color }}>
                    {matchedElement.symbol}
                  </div>
                  <div className="text-lg text-foreground">{matchedElement.name}</div>
                  <div className="text-xs text-muted-foreground">{matchedElement.mass} u • {matchedElement.category.replace(/-/g, " ")}</div>
                  {charge !== 0 && (
                    <div className="text-xs text-neon-orange mt-1 font-display">
                      {charge > 0 ? `${charge}+ cation` : `${Math.abs(charge)}− anion`}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">{matchedElement.description}</p>
                </div>
              ) : (
                <div className="text-sm text-muted-foreground">Unknown configuration (Z={protons})</div>
              )}
            </div>

            {mode === "explore" && (
              <div className="glass-panel p-4">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-3 uppercase">Select Element</h3>
                <div className="grid grid-cols-6 gap-1.5 max-h-48 overflow-y-auto">
                  {quickElements.map(el => (
                    <button
                      key={el.number}
                      onClick={() => selectElement(el.number)}
                      className={`p-1.5 rounded-md text-[10px] font-display transition-all duration-200 ${
                        protons === el.number ? "bg-primary/20 text-primary ring-1 ring-primary" : "glass-panel text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <div style={{ color: el.color }}>{el.symbol}</div>
                      <div className="text-[8px] text-muted-foreground">{el.number}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Particle controls */}
            <div className="glass-panel p-4 space-y-3">
              <h3 className="font-display text-xs tracking-widest text-muted-foreground uppercase">Particles</h3>

              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Protons (p⁺)</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => { setProtons(Math.max(1, protons - 1)); }} className="p-1 rounded-md glass-panel text-muted-foreground hover:text-foreground"><Minus className="h-3 w-3" /></button>
                  <span className="font-display text-sm w-8 text-center text-primary">{protons}</span>
                  <button onClick={() => setProtons(Math.min(118, protons + 1))} className="p-1 rounded-md glass-panel text-muted-foreground hover:text-foreground"><Plus className="h-3 w-3" /></button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Neutrons (n⁰)</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => setNeutrons(Math.max(0, neutrons - 1))} className="p-1 rounded-md glass-panel text-muted-foreground hover:text-foreground"><Minus className="h-3 w-3" /></button>
                  <span className="font-display text-sm w-8 text-center text-neon-orange">{neutrons}</span>
                  <button onClick={() => setNeutrons(neutrons + 1)} className="p-1 rounded-md glass-panel text-muted-foreground hover:text-foreground"><Plus className="h-3 w-3" /></button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">Electron Shells (e⁻)</span>
                  <span className="text-xs text-muted-foreground">Total: {totalElectrons}</span>
                </div>
                {electronShells.map((count, i) => (
                  <div key={i} className="flex items-center justify-between mb-2 ml-4">
                    <span className="text-xs text-muted-foreground">Shell {i + 1} (max {i === 0 ? 2 : i === 1 ? 8 : i === 2 ? 18 : 32})</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => adjustShellElectron(i, -1)} className="p-1 rounded-md glass-panel text-muted-foreground hover:text-foreground"><Minus className="h-3 w-3" /></button>
                      <span className="font-display text-xs w-6 text-center text-primary">{count}</span>
                      <button onClick={() => adjustShellElectron(i, 1)} className="p-1 rounded-md glass-panel text-muted-foreground hover:text-foreground"><Plus className="h-3 w-3" /></button>
                    </div>
                  </div>
                ))}
                <button onClick={addShell} className="text-xs text-primary hover:underline ml-4">+ Add shell</button>
              </div>
            </div>

            {/* Stats */}
            {matchedElement && (
              <div className="glass-panel p-4 animate-fade-in">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex justify-between"><span className="text-muted-foreground">Atomic #</span><span className="text-foreground">{matchedElement.number}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Mass</span><span className="text-foreground">{matchedElement.mass} u</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Valency</span><span className="text-foreground">{matchedElement.valency.join(", ")}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">EN</span><span className="text-foreground">{matchedElement.electronegativity ?? "N/A"}</span></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
