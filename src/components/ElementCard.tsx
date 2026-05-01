import { type Element } from "@/data/elements";

interface ElementCardProps {
  element: Element;
  onClick?: () => void;
  selected?: boolean;
  compact?: boolean;
}

export default function ElementCard({ element, onClick, selected, compact }: ElementCardProps) {
  if (compact) {
    return (
      <button
        onClick={onClick}
        className="element-card flex flex-col items-center justify-center w-full aspect-square text-center"
        style={{
          borderColor: selected ? element.color : undefined,
          boxShadow: selected ? `0 0 12px ${element.color}50` : undefined,
        }}
      >
        <span className="text-[10px] text-muted-foreground leading-none">{element.number}</span>
        <span className="text-sm font-bold font-display leading-tight" style={{ color: element.color }}>{element.symbol}</span>
        <span className="text-[8px] text-muted-foreground leading-none truncate w-full">{element.name}</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="glass-panel p-6 text-center transition-all duration-300 hover:scale-105 cursor-pointer animate-scale-in"
      style={{
        borderColor: `${element.color}40`,
        boxShadow: `0 0 20px ${element.color}20`,
      }}
    >
      <div className="text-xs text-muted-foreground mb-1">#{element.number}</div>
      <div className="text-4xl font-display font-bold mb-1" style={{ color: element.color }}>
        {element.symbol}
      </div>
      <div className="text-sm font-medium text-foreground mb-2">{element.name}</div>
      <div className="text-xs text-muted-foreground mb-3">{element.mass} u</div>
      <p className="text-xs text-muted-foreground leading-relaxed">{element.description}</p>
      <div className="mt-3 flex flex-wrap gap-1 justify-center">
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
          Valency: {element.valency.join(", ")}
        </span>
        {element.electronegativity && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
            EN: {element.electronegativity}
          </span>
        )}
      </div>
      <div className="mt-2 text-[10px] text-muted-foreground">
        Shells: [{element.electrons.join(", ")}]
      </div>
    </button>
  );
}
