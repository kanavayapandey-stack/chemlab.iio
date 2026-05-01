export interface Chemical {
  id: string;
  name: string;
  formula: string;
  color: string;
  type: "acid" | "base" | "metal" | "salt" | "water" | "other";
}

export interface Reaction {
  reactants: [string, string];
  products: string[];
  equation: string;
  type: string;
  color: string;
  bubbles: boolean;
  steam: boolean;
  glow: boolean;
  description: string;
  funFact: string;
  safety: string;
}

export const chemicals: Chemical[] = [
  { id: "hcl", name: "Hydrochloric Acid", formula: "HCl", color: "hsl(185, 100%, 50%)", type: "acid" },
  { id: "naoh", name: "Sodium Hydroxide", formula: "NaOH", color: "hsl(265, 80%, 60%)", type: "base" },
  { id: "h2so4", name: "Sulfuric Acid", formula: "H₂SO₄", color: "hsl(20, 100%, 60%)", type: "acid" },
  { id: "hno3", name: "Nitric Acid", formula: "HNO₃", color: "hsl(40, 100%, 55%)", type: "acid" },
  { id: "ch3cooh", name: "Acetic Acid (Vinegar)", formula: "CH₃COOH", color: "hsl(50, 80%, 70%)", type: "acid" },
  { id: "h3po4", name: "Phosphoric Acid", formula: "H₃PO₄", color: "hsl(30, 70%, 55%)", type: "acid" },
  { id: "koh", name: "Potassium Hydroxide", formula: "KOH", color: "hsl(280, 60%, 55%)", type: "base" },
  { id: "caoh2", name: "Calcium Hydroxide", formula: "Ca(OH)₂", color: "hsl(200, 30%, 80%)", type: "base" },
  { id: "nh3", name: "Ammonia Solution", formula: "NH₃(aq)", color: "hsl(160, 50%, 60%)", type: "base" },
  { id: "na", name: "Sodium Metal", formula: "Na", color: "hsl(40, 80%, 70%)", type: "metal" },
  { id: "zn", name: "Zinc Metal", formula: "Zn", color: "hsl(200, 20%, 65%)", type: "metal" },
  { id: "fe", name: "Iron", formula: "Fe", color: "hsl(20, 30%, 45%)", type: "metal" },
  { id: "mg", name: "Magnesium", formula: "Mg", color: "hsl(0, 0%, 75%)", type: "metal" },
  { id: "cu", name: "Copper", formula: "Cu", color: "hsl(25, 80%, 55%)", type: "metal" },
  { id: "al", name: "Aluminium", formula: "Al", color: "hsl(0, 0%, 70%)", type: "metal" },
  { id: "cuso4", name: "Copper Sulfate", formula: "CuSO₄", color: "hsl(210, 90%, 55%)", type: "salt" },
  { id: "nahco3", name: "Baking Soda", formula: "NaHCO₃", color: "hsl(0, 0%, 90%)", type: "salt" },
  { id: "nacl", name: "Table Salt", formula: "NaCl", color: "hsl(0, 0%, 95%)", type: "salt" },
  { id: "agno3", name: "Silver Nitrate", formula: "AgNO₃", color: "hsl(0, 0%, 85%)", type: "salt" },
  { id: "feso4", name: "Iron Sulfate", formula: "FeSO₄", color: "hsl(120, 40%, 50%)", type: "salt" },
  { id: "water", name: "Water", formula: "H₂O", color: "hsl(200, 80%, 60%)", type: "water" },
  { id: "h2o2", name: "Hydrogen Peroxide", formula: "H₂O₂", color: "hsl(200, 60%, 75%)", type: "other" },
  { id: "phenol", name: "Phenolphthalein", formula: "Indicator", color: "hsl(330, 80%, 60%)", type: "other" },
  { id: "litmus", name: "Litmus Solution", formula: "Indicator", color: "hsl(270, 60%, 50%)", type: "other" },
];

export const reactions: Reaction[] = [
  {
    reactants: ["hcl", "naoh"],
    products: ["NaCl", "H₂O"],
    equation: "HCl + NaOH → NaCl + H₂O",
    type: "Neutralization",
    color: "hsl(185, 60%, 55%)",
    bubbles: false, steam: true, glow: true,
    description: "An acid-base neutralization producing table salt and water. The reaction is exothermic!",
    funFact: "This is how antacids work in your stomach!",
    safety: "⚠️ Both HCl and NaOH are corrosive. Always wear gloves and goggles."
  },
  {
    reactants: ["hcl", "koh"],
    products: ["KCl", "H₂O"],
    equation: "HCl + KOH → KCl + H₂O",
    type: "Neutralization",
    color: "hsl(200, 60%, 55%)",
    bubbles: false, steam: true, glow: true,
    description: "Hydrochloric acid and potassium hydroxide neutralize to form potassium chloride and water.",
    funFact: "KCl is used as a salt substitute for people on low-sodium diets!",
    safety: "⚠️ Both reactants are corrosive."
  },
  {
    reactants: ["h2so4", "naoh"],
    products: ["Na₂SO₄", "H₂O"],
    equation: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O",
    type: "Neutralization",
    color: "hsl(30, 70%, 55%)",
    bubbles: false, steam: true, glow: true,
    description: "Sulfuric acid reacts with sodium hydroxide in a strongly exothermic neutralization.",
    funFact: "Na₂SO₄ (Glauber's salt) was historically used as a laxative!",
    safety: "🔴 Concentrated H₂SO₄ is extremely dangerous. Use with extreme care."
  },
  {
    reactants: ["zn", "hcl"],
    products: ["ZnCl₂", "H₂"],
    equation: "Zn + 2HCl → ZnCl₂ + H₂↑",
    type: "Single Displacement",
    color: "hsl(185, 80%, 60%)",
    bubbles: true, steam: false, glow: false,
    description: "Zinc displaces hydrogen from hydrochloric acid, producing hydrogen gas bubbles.",
    funFact: "The hydrogen gas produced is flammable and makes a 'squeaky pop' test!",
    safety: "⚠️ Hydrogen gas is highly flammable. No open flames nearby."
  },
  {
    reactants: ["mg", "hcl"],
    products: ["MgCl₂", "H₂"],
    equation: "Mg + 2HCl → MgCl₂ + H₂↑",
    type: "Single Displacement",
    color: "hsl(185, 90%, 65%)",
    bubbles: true, steam: true, glow: true,
    description: "Magnesium reacts vigorously with HCl, producing hydrogen gas and heat.",
    funFact: "Magnesium burns with a brilliant white light used in fireworks!",
    safety: "⚠️ Reaction is very exothermic. Use small quantities."
  },
  {
    reactants: ["fe", "h2so4"],
    products: ["FeSO₄", "H₂"],
    equation: "Fe + H₂SO₄ → FeSO₄ + H₂↑",
    type: "Single Displacement",
    color: "hsl(120, 50%, 45%)",
    bubbles: true, steam: false, glow: false,
    description: "Iron reacts with dilute sulfuric acid to produce iron sulfate and hydrogen gas.",
    funFact: "FeSO₄ (green vitriol) has been known since ancient times!",
    safety: "⚠️ Use dilute acid only. Concentrated H₂SO₄ reacts differently."
  },
  {
    reactants: ["nahco3", "ch3cooh"],
    products: ["CH₃COONa", "H₂O", "CO₂"],
    equation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑",
    type: "Double Displacement (Gas Evolution)",
    color: "hsl(50, 80%, 65%)",
    bubbles: true, steam: false, glow: false,
    description: "The classic volcano reaction! Baking soda and vinegar produce carbon dioxide gas.",
    funFact: "This reaction is used in baking to make dough rise!",
    safety: "✅ Safe for home experiments. CO₂ is non-toxic in small amounts."
  },
  {
    reactants: ["fe", "cuso4"],
    products: ["FeSO₄", "Cu"],
    equation: "Fe + CuSO₄ → FeSO₄ + Cu",
    type: "Single Displacement",
    color: "hsl(20, 70%, 50%)",
    bubbles: false, steam: false, glow: true,
    description: "Iron displaces copper from copper sulfate. Watch the color change from blue to green!",
    funFact: "This proves iron is more reactive than copper in the activity series.",
    safety: "⚠️ Copper sulfate is toxic if ingested. Handle with care."
  },
  {
    reactants: ["na", "water"],
    products: ["NaOH", "H₂"],
    equation: "2Na + 2H₂O → 2NaOH + H₂↑",
    type: "Reactive Metal + Water",
    color: "hsl(40, 100%, 60%)",
    bubbles: true, steam: true, glow: true,
    description: "Sodium reacts violently with water! It fizzes, melts, and can catch fire.",
    funFact: "Sodium is stored in oil because it reacts with moisture in air!",
    safety: "🔴 EXTREMELY DANGEROUS! Never attempt this without professional supervision."
  },
  {
    reactants: ["agno3", "nacl"],
    products: ["AgCl↓", "NaNO₃"],
    equation: "AgNO₃ + NaCl → AgCl↓ + NaNO₃",
    type: "Double Displacement (Precipitation)",
    color: "hsl(0, 0%, 85%)",
    bubbles: false, steam: false, glow: true,
    description: "Silver nitrate and sodium chloride form a white precipitate of silver chloride.",
    funFact: "AgCl is light-sensitive — this is the basis of traditional photography!",
    safety: "⚠️ Silver nitrate stains skin and clothes permanently."
  },
  {
    reactants: ["al", "hcl"],
    products: ["AlCl₃", "H₂"],
    equation: "2Al + 6HCl → 2AlCl₃ + 3H₂↑",
    type: "Single Displacement",
    color: "hsl(185, 70%, 55%)",
    bubbles: true, steam: true, glow: false,
    description: "Aluminium reacts with hydrochloric acid to produce aluminium chloride and hydrogen gas.",
    funFact: "Aluminium foil reacts with HCl — try it in a controlled lab!",
    safety: "⚠️ Produces flammable hydrogen gas. Adequate ventilation required."
  },
  {
    reactants: ["caoh2", "hcl"],
    products: ["CaCl₂", "H₂O"],
    equation: "Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O",
    type: "Neutralization",
    color: "hsl(200, 50%, 60%)",
    bubbles: false, steam: true, glow: false,
    description: "Lime water (calcium hydroxide) neutralizes hydrochloric acid.",
    funFact: "Ca(OH)₂ is used to make cement and treat acidic soil!",
    safety: "⚠️ Calcium hydroxide is irritating to skin. Wear gloves."
  },
  {
    reactants: ["cu", "agno3"],
    products: ["Cu(NO₃)₂", "Ag"],
    equation: "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag",
    type: "Single Displacement",
    color: "hsl(210, 80%, 55%)",
    bubbles: false, steam: false, glow: true,
    description: "Copper displaces silver from silver nitrate. Silver crystals form on the copper!",
    funFact: "This creates beautiful silver crystal trees in the lab!",
    safety: "⚠️ Silver nitrate is corrosive and stains skin black."
  },
  {
    reactants: ["mg", "water"],
    products: ["Mg(OH)₂", "H₂"],
    equation: "Mg + 2H₂O → Mg(OH)₂ + H₂↑",
    type: "Reactive Metal + Water",
    color: "hsl(0, 0%, 80%)",
    bubbles: true, steam: true, glow: false,
    description: "Magnesium reacts slowly with cold water but vigorously with hot water or steam.",
    funFact: "Mg(OH)₂ is 'milk of magnesia' — used as an antacid!",
    safety: "⚠️ Reaction with steam is vigorous. Use small pieces."
  },
];

export function findReaction(a: string, b: string): Reaction | null {
  return reactions.find(r =>
    (r.reactants[0] === a && r.reactants[1] === b) ||
    (r.reactants[0] === b && r.reactants[1] === a)
  ) || null;
}
