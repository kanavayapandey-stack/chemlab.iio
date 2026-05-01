export interface Challenge {
  id: string;
  title: string;
  description: string;
  hint: string;
  requiredReactants: [string, string];
  points: number;
  badge: string;
}

export const challenges: Challenge[] = [
  {
    id: "neutralize",
    title: "Neutralize an Acid",
    description: "Combine an acid and a base to create a neutralization reaction.",
    hint: "Try mixing HCl with NaOH!",
    requiredReactants: ["hcl", "naoh"],
    points: 100,
    badge: "🧪"
  },
  {
    id: "volcano",
    title: "Create a Volcano!",
    description: "Make the classic baking soda and vinegar reaction.",
    hint: "Baking soda + vinegar = fizzy fun!",
    requiredReactants: ["nahco3", "vinegar"],
    points: 150,
    badge: "🌋"
  },
  {
    id: "displace",
    title: "Displace Copper",
    description: "Use a more reactive metal to displace copper from its solution.",
    hint: "Iron + Copper Sulfate works!",
    requiredReactants: ["fe", "cuso4"],
    points: 200,
    badge: "⚡"
  },
  {
    id: "hydrogen",
    title: "Generate Hydrogen Gas",
    description: "Create hydrogen gas using a metal and an acid.",
    hint: "Zinc + HCl produces hydrogen!",
    requiredReactants: ["zn", "hcl"],
    points: 175,
    badge: "💨"
  },
];
