import { type Reaction } from "@/data/reactions";
import { AlertTriangle, Lightbulb, Sparkles } from "lucide-react";

interface ReactionPanelProps {
  reaction: Reaction;
}

export default function ReactionPanel({ reaction }: ReactionPanelProps) {
  return (
    <div className="glass-panel p-6 animate-scale-in space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-primary" />
        <h3 className="font-display text-lg tracking-wide neon-text">{reaction.type}</h3>
      </div>

      <div className="glass-panel p-4 text-center">
        <p className="font-display text-sm tracking-widest text-foreground">{reaction.equation}</p>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">{reaction.description}</p>

      <div className="flex items-start gap-2 p-3 rounded-lg bg-neon-yellow/5 border border-neon-yellow/20">
        <Lightbulb className="h-4 w-4 text-neon-yellow mt-0.5 shrink-0" />
        <p className="text-xs text-muted-foreground">{reaction.funFact}</p>
      </div>

      <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
        <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
        <p className="text-xs text-muted-foreground">{reaction.safety}</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {reaction.bubbles && <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">💧 Bubbles</span>}
        {reaction.steam && <span className="text-xs px-2 py-1 rounded-full bg-neon-orange/10 text-neon-orange">♨️ Steam</span>}
        {reaction.glow && <span className="text-xs px-2 py-1 rounded-full bg-neon-green/10 text-neon-green">✨ Glow</span>}
      </div>
    </div>
  );
}
