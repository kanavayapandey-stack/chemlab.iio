import { useState } from "react";
import { challenges } from "@/data/challenges";
import { chemicals, findReaction } from "@/data/reactions";
import BeakerComponent from "@/components/Beaker";
import ReactionPanel from "@/components/ReactionPanel";
import { Trophy, Star, Lightbulb, Check } from "lucide-react";

export default function Challenges() {
  const [activeChallenge, setActiveChallenge] = useState(challenges[0]);
  const [selected, setSelected] = useState<[string | null, string | null]>([null, null]);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [showHint, setShowHint] = useState(false);
  const [points, setPoints] = useState(0);

  const addChemical = (id: string) => {
    if (!selected[0]) {
      setSelected([id, null]);
    } else if (!selected[1] && id !== selected[0]) {
      setSelected([selected[0], id]);
      // Check if correct
      const [a, b] = activeChallenge.requiredReactants;
      if ((selected[0] === a && id === b) || (selected[0] === b && id === a)) {
        setCompleted(prev => new Set(prev).add(activeChallenge.id));
        setPoints(p => p + activeChallenge.points);
      }
    }
  };

  const reaction = selected[0] && selected[1] ? findReaction(selected[0], selected[1]) : null;
  const isCorrect = completed.has(activeChallenge.id);

  const resetChallenge = () => {
    setSelected([null, null]);
    setShowHint(false);
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-2xl tracking-wider neon-text">Challenges 🏆</h1>
          <div className="flex items-center gap-2 glass-panel px-4 py-2">
            <Star className="h-4 w-4 text-neon-yellow" />
            <span className="font-display text-sm text-neon-yellow">{points} pts</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Challenge list */}
          <div className="space-y-3">
            {challenges.map(c => (
              <button
                key={c.id}
                onClick={() => { setActiveChallenge(c); resetChallenge(); }}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 border ${
                  activeChallenge.id === c.id ? "border-primary/50 bg-primary/5 neon-glow" : "glass-panel"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{c.badge}</span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">{c.title}</div>
                    <div className="text-xs text-muted-foreground">{c.points} pts</div>
                  </div>
                  {completed.has(c.id) && <Check className="h-4 w-4 text-accent" />}
                </div>
              </button>
            ))}
          </div>

          {/* Challenge area */}
          <div className="md:col-span-2 space-y-6">
            <div className="glass-panel p-6">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-3xl">{activeChallenge.badge}</span>
                <div>
                  <h2 className="font-display text-lg tracking-wider text-foreground">{activeChallenge.title}</h2>
                  <p className="text-sm text-muted-foreground">{activeChallenge.description}</p>
                </div>
              </div>

              {/* Hint */}
              <button
                onClick={() => setShowHint(!showHint)}
                className="flex items-center gap-1 text-xs text-neon-yellow hover:underline mb-4"
              >
                <Lightbulb className="h-3 w-3" /> {showHint ? "Hide hint" : "Show hint"}
              </button>
              {showHint && (
                <p className="text-xs text-neon-yellow/80 mb-4 animate-fade-in">{activeChallenge.hint}</p>
              )}

              {/* Chemical selection */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-6">
                {chemicals.map(c => (
                  <button
                    key={c.id}
                    onClick={() => addChemical(c.id)}
                    disabled={selected[1] !== null}
                    className="p-2 rounded-lg text-center transition-all duration-200 hover:scale-105 disabled:opacity-40 border"
                    style={{
                      borderColor: selected[0] === c.id || selected[1] === c.id ? c.color : "hsl(225 30% 18%)",
                      background: selected[0] === c.id || selected[1] === c.id ? `${c.color}15` : "transparent",
                    }}
                  >
                    <div className="text-xs font-display" style={{ color: c.color }}>{c.formula}</div>
                    <div className="text-[9px] text-muted-foreground">{c.name}</div>
                  </button>
                ))}
              </div>

              {/* Result */}
              {selected[1] && (
                <div className="flex flex-col items-center gap-4 animate-scale-in">
                  <BeakerComponent
                    liquidColor={reaction?.color || "hsl(200 50% 50%)"}
                    fillLevel={60}
                    bubbles={reaction?.bubbles}
                    steam={reaction?.steam}
                    glow={reaction?.glow}
                  />

                  {isCorrect ? (
                    <div className="glass-panel p-4 text-center neon-glow-green animate-scale-in">
                      <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
                      <p className="font-display text-sm text-accent tracking-wider">Challenge Complete!</p>
                      <p className="text-xs text-muted-foreground mt-1">+{activeChallenge.points} points</p>
                    </div>
                  ) : (
                    <div className="glass-panel p-4 text-center animate-fade-in">
                      <p className="text-sm text-neon-orange">Not quite! Try a different combination.</p>
                    </div>
                  )}

                  <button onClick={resetChallenge} className="text-xs text-primary hover:underline">Try again</button>
                </div>
              )}

              {reaction && selected[1] && <div className="mt-6"><ReactionPanel reaction={reaction} /></div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
