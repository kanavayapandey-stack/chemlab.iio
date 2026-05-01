import { useState } from "react";
import { chemicals, findReaction, type Chemical } from "@/data/reactions";
import BeakerComponent from "@/components/Beaker";
import ReactionPanel from "@/components/ReactionPanel";
import { RotateCcw, FlaskConical } from "lucide-react";

const typeFilters = ["all", "acid", "base", "metal", "salt", "water", "other"] as const;

export default function VirtualLab() {
  const [selected, setSelected] = useState<[string | null, string | null]>([null, null]);
  const [reacting, setReacting] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  const chem1 = chemicals.find(c => c.id === selected[0]);
  const chem2 = chemicals.find(c => c.id === selected[1]);
  const reaction = selected[0] && selected[1] ? findReaction(selected[0], selected[1]) : null;

  const addChemical = (id: string) => {
    if (reacting) return;
    if (!selected[0]) {
      setSelected([id, null]);
    } else if (!selected[1] && id !== selected[0]) {
      setSelected([selected[0], id]);
      setReacting(true);
    }
  };

  const reset = () => {
    setSelected([null, null]);
    setReacting(false);
  };

  const mixedColor = reaction?.color || (chem1 && chem2 ? "hsl(200, 40%, 50%)" : chem1?.color || "hsl(185 100% 50% / 0.3)");
  const filtered = filter === "all" ? chemicals : chemicals.filter(c => c.type === filter);

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl tracking-wider neon-text">Virtual Lab 🧪</h1>
            <p className="text-sm text-muted-foreground mt-1">Select two chemicals to mix them</p>
          </div>
          <button onClick={reset} className="flex items-center gap-2 px-4 py-2 rounded-lg glass-panel text-sm text-muted-foreground hover:text-foreground transition-colors">
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Chemical shelf */}
          <div className="lg:col-span-4 glass-panel p-4">
            <h2 className="font-display text-xs tracking-widest text-muted-foreground mb-3 uppercase flex items-center gap-2">
              <FlaskConical className="h-3.5 w-3.5" /> Chemical Shelf
            </h2>
            {/* Type filter */}
            <div className="flex flex-wrap gap-1 mb-3">
              {typeFilters.map(t => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-2 py-1 rounded-md text-[10px] font-display tracking-wider transition-all capitalize ${
                    filter === t ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-[60vh] overflow-y-auto pr-1">
              {filtered.map(c => {
                const isSelected = selected[0] === c.id || selected[1] === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => addChemical(c.id)}
                    disabled={reacting || isSelected}
                    className="p-3 rounded-lg text-left transition-all duration-200 hover:scale-[1.03] disabled:opacity-40 border"
                    style={{
                      borderColor: isSelected ? c.color : "hsl(225 30% 18%)",
                      background: isSelected ? `${c.color}15` : "transparent",
                    }}
                  >
                    <div className="text-xs font-display tracking-wide" style={{ color: c.color }}>{c.formula}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5 truncate">{c.name}</div>
                    <div className="text-[9px] text-muted-foreground/60 capitalize">{c.type}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Beaker area */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center min-h-[400px]">
            {/* Always show beakers */}
            <div className="flex items-end gap-8 mb-8">
              <div className={`transition-all duration-300 ${chem1 ? "opacity-100" : "opacity-30"}`}>
                <BeakerComponent
                  liquidColor={chem1?.color || "hsl(185 100% 50% / 0.1)"}
                  fillLevel={chem1 ? 45 : 0}
                  label={chem1?.formula || "Empty"}
                />
              </div>

              <div className="text-2xl font-display text-muted-foreground mb-16 animate-pulse-glow">+</div>

              <div className={`transition-all duration-300 ${chem2 ? "opacity-100" : "opacity-30"}`}>
                <BeakerComponent
                  liquidColor={chem2?.color || "hsl(185 100% 50% / 0.1)"}
                  fillLevel={chem2 ? 45 : 0}
                  label={chem2?.formula || "Empty"}
                />
              </div>
            </div>

            {/* Arrow */}
            {reacting && (
              <div className="text-2xl font-display text-primary mb-4 animate-fade-in">↓</div>
            )}

            {/* Result beaker */}
            <div className={`transition-all duration-500 ${reacting ? "opacity-100 scale-100" : "opacity-20 scale-95"}`}>
              <BeakerComponent
                liquidColor={mixedColor}
                fillLevel={reacting ? 65 : 0}
                bubbles={reacting && reaction?.bubbles}
                steam={reacting && reaction?.steam}
                glow={reacting && reaction?.glow}
                label={reacting ? "Result" : ""}
                className="scale-110"
              />
            </div>

            {reacting && !reaction && (
              <div className="glass-panel p-4 text-center animate-fade-in mt-4">
                <p className="text-sm text-muted-foreground">No significant reaction observed.</p>
                <p className="text-xs text-muted-foreground/60 mt-1">Try a different combination!</p>
              </div>
            )}
          </div>

          {/* Reaction info */}
          <div className="lg:col-span-4">
            {reaction && <ReactionPanel reaction={reaction} />}
            {!reaction && (
              <div className="glass-panel p-6">
                <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">How to use</h3>
                <div className="space-y-3 text-xs text-muted-foreground">
                  <p>1️⃣ Select a chemical from the shelf — it fills the first beaker</p>
                  <p>2️⃣ Select a second chemical — watch the reaction happen!</p>
                  <p>3️⃣ Read the results panel for equation & safety info</p>
                </div>
                <div className="mt-6 space-y-2 text-xs text-muted-foreground/80">
                  <p className="font-display tracking-wider text-muted-foreground text-[10px] uppercase mb-2">Try these combos</p>
                  <p>🧪 HCl + NaOH → Neutralization</p>
                  <p>🌋 NaHCO₃ + CH₃COOH → Volcano!</p>
                  <p>💨 Zn + HCl → Hydrogen gas</p>
                  <p>🔥 Na + H₂O → Explosive reaction</p>
                  <p>🪙 Fe + CuSO₄ → Copper displacement</p>
                  <p>📸 AgNO₃ + NaCl → Precipitation</p>
                  <p>✨ Cu + AgNO₃ → Silver crystals</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
