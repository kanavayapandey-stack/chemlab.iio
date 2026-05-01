import { useState, useMemo } from "react";
import { elements, getGridPosition, categoryColors, type Element } from "@/data/elements";
import AtomModel from "@/components/AtomModel";
import { X, Search } from "lucide-react";

export default function PeriodicTable() {
  const [selected, setSelected] = useState<Element | null>(null);
  const [search, setSearch] = useState("");
  const [highlightCat, setHighlightCat] = useState<string | null>(null);

  const grid = useMemo(() => {
    const cells: Record<string, Element> = {};
    elements.forEach(el => {
      const pos = getGridPosition(el);
      if (pos) cells[`${pos.row}-${pos.col}`] = el;
    });
    return cells;
  }, []);

  const matchesSearch = (el: Element) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return el.name.toLowerCase().includes(s) || el.symbol.toLowerCase().includes(s) || String(el.number).includes(s);
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="container mx-auto max-w-7xl">
        <h1 className="font-display text-2xl tracking-wider neon-text mb-2">Periodic Table</h1>
        <p className="text-sm text-muted-foreground mb-4">All 118 elements — tap any to explore</p>

        {/* Search */}
        <div className="flex flex-wrap gap-4 items-center mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search elements..."
              className="pl-9 pr-4 py-2 rounded-lg glass-panel text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary w-56"
            />
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-2 mb-4">
          {Object.entries(categoryColors).map(([cat, color]) => (
            <button
              key={cat}
              onClick={() => setHighlightCat(highlightCat === cat ? null : cat)}
              className={`flex items-center gap-1.5 px-2 py-1 rounded-md transition-all text-[10px] ${
                highlightCat === cat ? "ring-1 ring-primary" : ""
              }`}
            >
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
              <span className="text-muted-foreground capitalize">{cat.replace(/-/g, " ")}</span>
            </button>
          ))}
        </div>

        {/* Main table */}
        <div className="overflow-x-auto pb-4">
          <div className="grid gap-[2px]" style={{ gridTemplateColumns: "repeat(18, minmax(44px, 1fr))", minWidth: 850 }}>
            {/* Rows 0-6 (periods 1-7) */}
            {Array.from({ length: 7 * 18 }, (_, i) => {
              const row = Math.floor(i / 18);
              const col = i % 18;
              const el = grid[`${row}-${col}`];

              if (!el) return <div key={i} />;

              const dimmed = (highlightCat && el.category !== highlightCat) || (search && !matchesSearch(el));

              return (
                <button
                  key={el.number}
                  onClick={() => setSelected(el)}
                  className={`element-card flex flex-col items-center justify-center aspect-square text-center transition-all duration-200 ${
                    dimmed ? "opacity-20" : ""
                  } ${selected?.number === el.number ? "scale-110 ring-1 ring-primary" : ""}`}
                  style={{ borderColor: `${el.color}30` }}
                >
                  <span className="text-[8px] text-muted-foreground leading-none">{el.number}</span>
                  <span className="text-xs font-bold font-display leading-tight" style={{ color: el.color }}>{el.symbol}</span>
                </button>
              );
            })}
          </div>

          {/* Spacer */}
          <div className="h-4" />

          {/* Lanthanides row */}
          <div className="flex items-center gap-1 mb-1">
            <span className="text-[9px] text-muted-foreground w-12 shrink-0 font-display">La-Lu</span>
            <div className="grid gap-[2px] flex-1" style={{ gridTemplateColumns: "repeat(15, 1fr)" }}>
              {elements.filter(el => el.number >= 57 && el.number <= 71).map(el => {
                const dimmed = (highlightCat && el.category !== highlightCat) || (search && !matchesSearch(el));
                return (
                  <button
                    key={el.number}
                    onClick={() => setSelected(el)}
                    className={`element-card flex flex-col items-center justify-center aspect-square text-center transition-all duration-200 ${dimmed ? "opacity-20" : ""}`}
                    style={{ borderColor: `${el.color}30` }}
                  >
                    <span className="text-[7px] text-muted-foreground leading-none">{el.number}</span>
                    <span className="text-[10px] font-bold font-display leading-tight" style={{ color: el.color }}>{el.symbol}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actinides row */}
          <div className="flex items-center gap-1">
            <span className="text-[9px] text-muted-foreground w-12 shrink-0 font-display">Ac-Lr</span>
            <div className="grid gap-[2px] flex-1" style={{ gridTemplateColumns: "repeat(15, 1fr)" }}>
              {elements.filter(el => el.number >= 89 && el.number <= 103).map(el => {
                const dimmed = (highlightCat && el.category !== highlightCat) || (search && !matchesSearch(el));
                return (
                  <button
                    key={el.number}
                    onClick={() => setSelected(el)}
                    className={`element-card flex flex-col items-center justify-center aspect-square text-center transition-all duration-200 ${dimmed ? "opacity-20" : ""}`}
                    style={{ borderColor: `${el.color}30` }}
                  >
                    <span className="text-[7px] text-muted-foreground leading-none">{el.number}</span>
                    <span className="text-[10px] font-bold font-display leading-tight" style={{ color: el.color }}>{el.symbol}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detail modal */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4" onClick={() => setSelected(null)}>
            <div className="glass-panel p-8 max-w-lg w-full animate-scale-in relative" onClick={e => e.stopPropagation()}>
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-start gap-6">
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">#{selected.number}</div>
                  <div className="text-5xl font-display font-bold" style={{ color: selected.color }}>{selected.symbol}</div>
                  <div className="text-lg font-medium text-foreground">{selected.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">{selected.mass} u</div>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{selected.description}</p>

                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Category</span>
                      <span className="capitalize text-foreground">{selected.category.replace(/-/g, " ")}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Period</span>
                      <span className="text-foreground">{selected.period}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Group</span>
                      <span className="text-foreground">{selected.group ?? "N/A"}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Valency</span>
                      <span className="text-foreground">{selected.valency.join(", ")}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Electronegativity</span>
                      <span className="text-foreground">{selected.electronegativity ?? "N/A"}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Electron Config</span>
                      <span className="text-foreground">[{selected.electrons.join(", ")}]</span>
                    </div>
                  </div>
                </div>

                <AtomModel
                  protons={selected.number}
                  neutrons={Math.round(selected.mass) - selected.number}
                  electrons={selected.electrons}
                  size={180}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
