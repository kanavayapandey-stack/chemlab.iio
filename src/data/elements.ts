export interface Element {
  number: number;
  symbol: string;
  name: string;
  mass: number;
  category: string;
  group: number | null;
  period: number;
  electrons: number[];
  valency: number[];
  electronegativity: number | null;
  description: string;
  color: string;
}

export const categoryColors: Record<string, string> = {
  "alkali-metal": "hsl(20, 100%, 60%)",
  "alkaline-earth": "hsl(40, 100%, 55%)",
  "transition-metal": "hsl(185, 100%, 50%)",
  "post-transition": "hsl(160, 80%, 50%)",
  "metalloid": "hsl(110, 100%, 55%)",
  "nonmetal": "hsl(265, 80%, 60%)",
  "halogen": "hsl(330, 100%, 60%)",
  "noble-gas": "hsl(50, 100%, 55%)",
  "lanthanide": "hsl(200, 80%, 55%)",
  "actinide": "hsl(280, 60%, 55%)",
  "unknown": "hsl(0, 0%, 50%)",
};

function catColor(cat: string) {
  return categoryColors[cat] || "hsl(0,0%,50%)";
}

// Full 118 elements
export const elements: Element[] = [
  { number: 1, symbol: "H", name: "Hydrogen", mass: 1.008, category: "nonmetal", group: 1, period: 1, electrons: [1], valency: [1], electronegativity: 2.20, description: "Lightest element, most abundant in the universe.", color: catColor("nonmetal") },
  { number: 2, symbol: "He", name: "Helium", mass: 4.003, category: "noble-gas", group: 18, period: 1, electrons: [2], valency: [0], electronegativity: null, description: "Second lightest element, used in balloons.", color: catColor("noble-gas") },
  { number: 3, symbol: "Li", name: "Lithium", mass: 6.941, category: "alkali-metal", group: 1, period: 2, electrons: [2,1], valency: [1], electronegativity: 0.98, description: "Lightest metal, key in batteries.", color: catColor("alkali-metal") },
  { number: 4, symbol: "Be", name: "Beryllium", mass: 9.012, category: "alkaline-earth", group: 2, period: 2, electrons: [2,2], valency: [2], electronegativity: 1.57, description: "Lightweight metal for aerospace.", color: catColor("alkaline-earth") },
  { number: 5, symbol: "B", name: "Boron", mass: 10.81, category: "metalloid", group: 13, period: 2, electrons: [2,3], valency: [3], electronegativity: 2.04, description: "Metalloid used in glass and detergents.", color: catColor("metalloid") },
  { number: 6, symbol: "C", name: "Carbon", mass: 12.011, category: "nonmetal", group: 14, period: 2, electrons: [2,4], valency: [4], electronegativity: 2.55, description: "Basis of organic chemistry and life.", color: catColor("nonmetal") },
  { number: 7, symbol: "N", name: "Nitrogen", mass: 14.007, category: "nonmetal", group: 15, period: 2, electrons: [2,5], valency: [3], electronegativity: 3.04, description: "78% of Earth's atmosphere.", color: catColor("nonmetal") },
  { number: 8, symbol: "O", name: "Oxygen", mass: 15.999, category: "nonmetal", group: 16, period: 2, electrons: [2,6], valency: [2], electronegativity: 3.44, description: "Essential for respiration.", color: catColor("nonmetal") },
  { number: 9, symbol: "F", name: "Fluorine", mass: 18.998, category: "halogen", group: 17, period: 2, electrons: [2,7], valency: [1], electronegativity: 3.98, description: "Most electronegative element.", color: catColor("halogen") },
  { number: 10, symbol: "Ne", name: "Neon", mass: 20.180, category: "noble-gas", group: 18, period: 2, electrons: [2,8], valency: [0], electronegativity: null, description: "Glows orange-red in neon signs.", color: catColor("noble-gas") },
  { number: 11, symbol: "Na", name: "Sodium", mass: 22.990, category: "alkali-metal", group: 1, period: 3, electrons: [2,8,1], valency: [1], electronegativity: 0.93, description: "Reactive metal in table salt.", color: catColor("alkali-metal") },
  { number: 12, symbol: "Mg", name: "Magnesium", mass: 24.305, category: "alkaline-earth", group: 2, period: 3, electrons: [2,8,2], valency: [2], electronegativity: 1.31, description: "Lightweight metal in alloys.", color: catColor("alkaline-earth") },
  { number: 13, symbol: "Al", name: "Aluminium", mass: 26.982, category: "post-transition", group: 13, period: 3, electrons: [2,8,3], valency: [3], electronegativity: 1.61, description: "Most abundant metal in crust.", color: catColor("post-transition") },
  { number: 14, symbol: "Si", name: "Silicon", mass: 28.086, category: "metalloid", group: 14, period: 3, electrons: [2,8,4], valency: [4], electronegativity: 1.90, description: "Semiconductor for electronics.", color: catColor("metalloid") },
  { number: 15, symbol: "P", name: "Phosphorus", mass: 30.974, category: "nonmetal", group: 15, period: 3, electrons: [2,8,5], valency: [3,5], electronegativity: 2.19, description: "Essential for DNA and ATP.", color: catColor("nonmetal") },
  { number: 16, symbol: "S", name: "Sulfur", mass: 32.06, category: "nonmetal", group: 16, period: 3, electrons: [2,8,6], valency: [2,6], electronegativity: 2.58, description: "Yellow solid, used in gunpowder.", color: catColor("nonmetal") },
  { number: 17, symbol: "Cl", name: "Chlorine", mass: 35.45, category: "halogen", group: 17, period: 3, electrons: [2,8,7], valency: [1], electronegativity: 3.16, description: "Used in water purification.", color: catColor("halogen") },
  { number: 18, symbol: "Ar", name: "Argon", mass: 39.948, category: "noble-gas", group: 18, period: 3, electrons: [2,8,8], valency: [0], electronegativity: null, description: "Third most abundant gas.", color: catColor("noble-gas") },
  { number: 19, symbol: "K", name: "Potassium", mass: 39.098, category: "alkali-metal", group: 1, period: 4, electrons: [2,8,8,1], valency: [1], electronegativity: 0.82, description: "Essential mineral, found in bananas.", color: catColor("alkali-metal") },
  { number: 20, symbol: "Ca", name: "Calcium", mass: 40.078, category: "alkaline-earth", group: 2, period: 4, electrons: [2,8,8,2], valency: [2], electronegativity: 1.00, description: "Key component of bones and teeth.", color: catColor("alkaline-earth") },
  { number: 21, symbol: "Sc", name: "Scandium", mass: 44.956, category: "transition-metal", group: 3, period: 4, electrons: [2,8,9,2], valency: [3], electronegativity: 1.36, description: "Light transition metal.", color: catColor("transition-metal") },
  { number: 22, symbol: "Ti", name: "Titanium", mass: 47.867, category: "transition-metal", group: 4, period: 4, electrons: [2,8,10,2], valency: [4], electronegativity: 1.54, description: "Strong, lightweight, corrosion-resistant.", color: catColor("transition-metal") },
  { number: 23, symbol: "V", name: "Vanadium", mass: 50.942, category: "transition-metal", group: 5, period: 4, electrons: [2,8,11,2], valency: [5], electronegativity: 1.63, description: "Used in steel alloys.", color: catColor("transition-metal") },
  { number: 24, symbol: "Cr", name: "Chromium", mass: 51.996, category: "transition-metal", group: 6, period: 4, electrons: [2,8,13,1], valency: [3,6], electronegativity: 1.66, description: "Known for shiny chrome plating.", color: catColor("transition-metal") },
  { number: 25, symbol: "Mn", name: "Manganese", mass: 54.938, category: "transition-metal", group: 7, period: 4, electrons: [2,8,13,2], valency: [2,4,7], electronegativity: 1.55, description: "Essential in steel production.", color: catColor("transition-metal") },
  { number: 26, symbol: "Fe", name: "Iron", mass: 55.845, category: "transition-metal", group: 8, period: 4, electrons: [2,8,14,2], valency: [2,3], electronegativity: 1.83, description: "Most used metal, core of Earth.", color: catColor("transition-metal") },
  { number: 27, symbol: "Co", name: "Cobalt", mass: 58.933, category: "transition-metal", group: 9, period: 4, electrons: [2,8,15,2], valency: [2,3], electronegativity: 1.88, description: "Used in blue pigments and batteries.", color: catColor("transition-metal") },
  { number: 28, symbol: "Ni", name: "Nickel", mass: 58.693, category: "transition-metal", group: 10, period: 4, electrons: [2,8,16,2], valency: [2], electronegativity: 1.91, description: "Used in coins and stainless steel.", color: catColor("transition-metal") },
  { number: 29, symbol: "Cu", name: "Copper", mass: 63.546, category: "transition-metal", group: 11, period: 4, electrons: [2,8,18,1], valency: [1,2], electronegativity: 1.90, description: "Excellent conductor for wiring.", color: catColor("transition-metal") },
  { number: 30, symbol: "Zn", name: "Zinc", mass: 65.38, category: "transition-metal", group: 12, period: 4, electrons: [2,8,18,2], valency: [2], electronegativity: 1.65, description: "Used for galvanizing and batteries.", color: catColor("transition-metal") },
  { number: 31, symbol: "Ga", name: "Gallium", mass: 69.723, category: "post-transition", group: 13, period: 4, electrons: [2,8,18,3], valency: [3], electronegativity: 1.81, description: "Melts in your hand (29.8°C).", color: catColor("post-transition") },
  { number: 32, symbol: "Ge", name: "Germanium", mass: 72.63, category: "metalloid", group: 14, period: 4, electrons: [2,8,18,4], valency: [4], electronegativity: 2.01, description: "Semiconductor used in transistors.", color: catColor("metalloid") },
  { number: 33, symbol: "As", name: "Arsenic", mass: 74.922, category: "metalloid", group: 15, period: 4, electrons: [2,8,18,5], valency: [3,5], electronegativity: 2.18, description: "Toxic metalloid, historically infamous.", color: catColor("metalloid") },
  { number: 34, symbol: "Se", name: "Selenium", mass: 78.971, category: "nonmetal", group: 16, period: 4, electrons: [2,8,18,6], valency: [2,4,6], electronegativity: 2.55, description: "Essential trace element.", color: catColor("nonmetal") },
  { number: 35, symbol: "Br", name: "Bromine", mass: 79.904, category: "halogen", group: 17, period: 4, electrons: [2,8,18,7], valency: [1], electronegativity: 2.96, description: "Only liquid nonmetal at room temp.", color: catColor("halogen") },
  { number: 36, symbol: "Kr", name: "Krypton", mass: 83.798, category: "noble-gas", group: 18, period: 4, electrons: [2,8,18,8], valency: [0], electronegativity: 3.00, description: "Used in photographic flash.", color: catColor("noble-gas") },
  { number: 37, symbol: "Rb", name: "Rubidium", mass: 85.468, category: "alkali-metal", group: 1, period: 5, electrons: [2,8,18,8,1], valency: [1], electronegativity: 0.82, description: "Highly reactive alkali metal.", color: catColor("alkali-metal") },
  { number: 38, symbol: "Sr", name: "Strontium", mass: 87.62, category: "alkaline-earth", group: 2, period: 5, electrons: [2,8,18,8,2], valency: [2], electronegativity: 0.95, description: "Produces red fireworks.", color: catColor("alkaline-earth") },
  { number: 39, symbol: "Y", name: "Yttrium", mass: 88.906, category: "transition-metal", group: 3, period: 5, electrons: [2,8,18,9,2], valency: [3], electronegativity: 1.22, description: "Used in LEDs and lasers.", color: catColor("transition-metal") },
  { number: 40, symbol: "Zr", name: "Zirconium", mass: 91.224, category: "transition-metal", group: 4, period: 5, electrons: [2,8,18,10,2], valency: [4], electronegativity: 1.33, description: "Used in nuclear reactors.", color: catColor("transition-metal") },
  { number: 41, symbol: "Nb", name: "Niobium", mass: 92.906, category: "transition-metal", group: 5, period: 5, electrons: [2,8,18,12,1], valency: [5], electronegativity: 1.6, description: "Superconducting metal.", color: catColor("transition-metal") },
  { number: 42, symbol: "Mo", name: "Molybdenum", mass: 95.95, category: "transition-metal", group: 6, period: 5, electrons: [2,8,18,13,1], valency: [6], electronegativity: 2.16, description: "High melting point steel alloy.", color: catColor("transition-metal") },
  { number: 43, symbol: "Tc", name: "Technetium", mass: 98, category: "transition-metal", group: 7, period: 5, electrons: [2,8,18,13,2], valency: [7], electronegativity: 1.9, description: "First artificially made element.", color: catColor("transition-metal") },
  { number: 44, symbol: "Ru", name: "Ruthenium", mass: 101.07, category: "transition-metal", group: 8, period: 5, electrons: [2,8,18,15,1], valency: [3,4], electronegativity: 2.2, description: "Rare platinum group metal.", color: catColor("transition-metal") },
  { number: 45, symbol: "Rh", name: "Rhodium", mass: 102.906, category: "transition-metal", group: 9, period: 5, electrons: [2,8,18,16,1], valency: [3], electronegativity: 2.28, description: "Used in catalytic converters.", color: catColor("transition-metal") },
  { number: 46, symbol: "Pd", name: "Palladium", mass: 106.42, category: "transition-metal", group: 10, period: 5, electrons: [2,8,18,18], valency: [2,4], electronegativity: 2.20, description: "Precious metal for catalysis.", color: catColor("transition-metal") },
  { number: 47, symbol: "Ag", name: "Silver", mass: 107.868, category: "transition-metal", group: 11, period: 5, electrons: [2,8,18,18,1], valency: [1], electronegativity: 1.93, description: "Best conductor of electricity.", color: catColor("transition-metal") },
  { number: 48, symbol: "Cd", name: "Cadmium", mass: 112.414, category: "transition-metal", group: 12, period: 5, electrons: [2,8,18,18,2], valency: [2], electronegativity: 1.69, description: "Toxic metal used in batteries.", color: catColor("transition-metal") },
  { number: 49, symbol: "In", name: "Indium", mass: 114.818, category: "post-transition", group: 13, period: 5, electrons: [2,8,18,18,3], valency: [3], electronegativity: 1.78, description: "Soft metal for touchscreens.", color: catColor("post-transition") },
  { number: 50, symbol: "Sn", name: "Tin", mass: 118.710, category: "post-transition", group: 14, period: 5, electrons: [2,8,18,18,4], valency: [2,4], electronegativity: 1.96, description: "Used in tin cans and solder.", color: catColor("post-transition") },
  { number: 51, symbol: "Sb", name: "Antimony", mass: 121.760, category: "metalloid", group: 15, period: 5, electrons: [2,8,18,18,5], valency: [3,5], electronegativity: 2.05, description: "Used in flame retardants.", color: catColor("metalloid") },
  { number: 52, symbol: "Te", name: "Tellurium", mass: 127.60, category: "metalloid", group: 16, period: 5, electrons: [2,8,18,18,6], valency: [2,4,6], electronegativity: 2.1, description: "Rare metalloid in solar cells.", color: catColor("metalloid") },
  { number: 53, symbol: "I", name: "Iodine", mass: 126.904, category: "halogen", group: 17, period: 5, electrons: [2,8,18,18,7], valency: [1], electronegativity: 2.66, description: "Essential for thyroid function.", color: catColor("halogen") },
  { number: 54, symbol: "Xe", name: "Xenon", mass: 131.293, category: "noble-gas", group: 18, period: 5, electrons: [2,8,18,18,8], valency: [0], electronegativity: 2.6, description: "Used in flash lamps and ion engines.", color: catColor("noble-gas") },
  { number: 55, symbol: "Cs", name: "Caesium", mass: 132.905, category: "alkali-metal", group: 1, period: 6, electrons: [2,8,18,18,8,1], valency: [1], electronegativity: 0.79, description: "Most reactive stable metal.", color: catColor("alkali-metal") },
  { number: 56, symbol: "Ba", name: "Barium", mass: 137.327, category: "alkaline-earth", group: 2, period: 6, electrons: [2,8,18,18,8,2], valency: [2], electronegativity: 0.89, description: "Green fireworks, medical imaging.", color: catColor("alkaline-earth") },
  { number: 57, symbol: "La", name: "Lanthanum", mass: 138.905, category: "lanthanide", group: 3, period: 6, electrons: [2,8,18,18,9,2], valency: [3], electronegativity: 1.1, description: "First of the lanthanide series.", color: catColor("lanthanide") },
  { number: 58, symbol: "Ce", name: "Cerium", mass: 140.116, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,19,9,2], valency: [3,4], electronegativity: 1.12, description: "Most abundant rare earth element.", color: catColor("lanthanide") },
  { number: 59, symbol: "Pr", name: "Praseodymium", mass: 140.908, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,21,8,2], valency: [3], electronegativity: 1.13, description: "Used in magnets and lasers.", color: catColor("lanthanide") },
  { number: 60, symbol: "Nd", name: "Neodymium", mass: 144.242, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,22,8,2], valency: [3], electronegativity: 1.14, description: "Key in powerful magnets.", color: catColor("lanthanide") },
  { number: 61, symbol: "Pm", name: "Promethium", mass: 145, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,23,8,2], valency: [3], electronegativity: 1.13, description: "Radioactive, used in batteries.", color: catColor("lanthanide") },
  { number: 62, symbol: "Sm", name: "Samarium", mass: 150.36, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,24,8,2], valency: [3], electronegativity: 1.17, description: "Used in magnets and reactors.", color: catColor("lanthanide") },
  { number: 63, symbol: "Eu", name: "Europium", mass: 151.964, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,25,8,2], valency: [2,3], electronegativity: 1.2, description: "Red phosphor in TV screens.", color: catColor("lanthanide") },
  { number: 64, symbol: "Gd", name: "Gadolinium", mass: 157.25, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,25,9,2], valency: [3], electronegativity: 1.2, description: "Used in MRI contrast agents.", color: catColor("lanthanide") },
  { number: 65, symbol: "Tb", name: "Terbium", mass: 158.925, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,27,8,2], valency: [3], electronegativity: 1.2, description: "Green phosphor in displays.", color: catColor("lanthanide") },
  { number: 66, symbol: "Dy", name: "Dysprosium", mass: 162.500, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,28,8,2], valency: [3], electronegativity: 1.22, description: "Used in hard disk magnets.", color: catColor("lanthanide") },
  { number: 67, symbol: "Ho", name: "Holmium", mass: 164.930, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,29,8,2], valency: [3], electronegativity: 1.23, description: "Highest magnetic moment.", color: catColor("lanthanide") },
  { number: 68, symbol: "Er", name: "Erbium", mass: 167.259, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,30,8,2], valency: [3], electronegativity: 1.24, description: "Used in fiber optic amplifiers.", color: catColor("lanthanide") },
  { number: 69, symbol: "Tm", name: "Thulium", mass: 168.934, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,31,8,2], valency: [3], electronegativity: 1.25, description: "Rarest naturally occurring lanthanide.", color: catColor("lanthanide") },
  { number: 70, symbol: "Yb", name: "Ytterbium", mass: 173.045, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,32,8,2], valency: [2,3], electronegativity: 1.1, description: "Used in atomic clocks.", color: catColor("lanthanide") },
  { number: 71, symbol: "Lu", name: "Lutetium", mass: 174.967, category: "lanthanide", group: null, period: 6, electrons: [2,8,18,32,9,2], valency: [3], electronegativity: 1.27, description: "Last of the lanthanides.", color: catColor("lanthanide") },
  { number: 72, symbol: "Hf", name: "Hafnium", mass: 178.49, category: "transition-metal", group: 4, period: 6, electrons: [2,8,18,32,10,2], valency: [4], electronegativity: 1.3, description: "Used in nuclear control rods.", color: catColor("transition-metal") },
  { number: 73, symbol: "Ta", name: "Tantalum", mass: 180.948, category: "transition-metal", group: 5, period: 6, electrons: [2,8,18,32,11,2], valency: [5], electronegativity: 1.5, description: "Used in capacitors and implants.", color: catColor("transition-metal") },
  { number: 74, symbol: "W", name: "Tungsten", mass: 183.84, category: "transition-metal", group: 6, period: 6, electrons: [2,8,18,32,12,2], valency: [6], electronegativity: 2.36, description: "Highest melting point of all metals.", color: catColor("transition-metal") },
  { number: 75, symbol: "Re", name: "Rhenium", mass: 186.207, category: "transition-metal", group: 7, period: 6, electrons: [2,8,18,32,13,2], valency: [4,7], electronegativity: 1.9, description: "Rare, used in jet engines.", color: catColor("transition-metal") },
  { number: 76, symbol: "Os", name: "Osmium", mass: 190.23, category: "transition-metal", group: 8, period: 6, electrons: [2,8,18,32,14,2], valency: [4,8], electronegativity: 2.2, description: "Densest naturally occurring element.", color: catColor("transition-metal") },
  { number: 77, symbol: "Ir", name: "Iridium", mass: 192.217, category: "transition-metal", group: 9, period: 6, electrons: [2,8,18,32,15,2], valency: [3,4], electronegativity: 2.20, description: "Most corrosion-resistant metal.", color: catColor("transition-metal") },
  { number: 78, symbol: "Pt", name: "Platinum", mass: 195.084, category: "transition-metal", group: 10, period: 6, electrons: [2,8,18,32,17,1], valency: [2,4], electronegativity: 2.28, description: "Precious metal, catalytic converter.", color: catColor("transition-metal") },
  { number: 79, symbol: "Au", name: "Gold", mass: 196.967, category: "transition-metal", group: 11, period: 6, electrons: [2,8,18,32,18,1], valency: [1,3], electronegativity: 2.54, description: "Prized precious metal.", color: catColor("transition-metal") },
  { number: 80, symbol: "Hg", name: "Mercury", mass: 200.592, category: "transition-metal", group: 12, period: 6, electrons: [2,8,18,32,18,2], valency: [1,2], electronegativity: 2.00, description: "Only liquid metal at room temp.", color: catColor("transition-metal") },
  { number: 81, symbol: "Tl", name: "Thallium", mass: 204.38, category: "post-transition", group: 13, period: 6, electrons: [2,8,18,32,18,3], valency: [1,3], electronegativity: 1.62, description: "Toxic heavy metal.", color: catColor("post-transition") },
  { number: 82, symbol: "Pb", name: "Lead", mass: 207.2, category: "post-transition", group: 14, period: 6, electrons: [2,8,18,32,18,4], valency: [2,4], electronegativity: 1.87, description: "Dense, soft, radiation shield.", color: catColor("post-transition") },
  { number: 83, symbol: "Bi", name: "Bismuth", mass: 208.980, category: "post-transition", group: 15, period: 6, electrons: [2,8,18,32,18,5], valency: [3,5], electronegativity: 2.02, description: "Beautiful rainbow crystals.", color: catColor("post-transition") },
  { number: 84, symbol: "Po", name: "Polonium", mass: 209, category: "post-transition", group: 16, period: 6, electrons: [2,8,18,32,18,6], valency: [2,4], electronegativity: 2.0, description: "Highly radioactive element.", color: catColor("post-transition") },
  { number: 85, symbol: "At", name: "Astatine", mass: 210, category: "halogen", group: 17, period: 6, electrons: [2,8,18,32,18,7], valency: [1], electronegativity: 2.2, description: "Rarest naturally occurring element.", color: catColor("halogen") },
  { number: 86, symbol: "Rn", name: "Radon", mass: 222, category: "noble-gas", group: 18, period: 6, electrons: [2,8,18,32,18,8], valency: [0], electronegativity: 2.2, description: "Radioactive noble gas.", color: catColor("noble-gas") },
  { number: 87, symbol: "Fr", name: "Francium", mass: 223, category: "alkali-metal", group: 1, period: 7, electrons: [2,8,18,32,18,8,1], valency: [1], electronegativity: 0.7, description: "Most unstable natural element.", color: catColor("alkali-metal") },
  { number: 88, symbol: "Ra", name: "Radium", mass: 226, category: "alkaline-earth", group: 2, period: 7, electrons: [2,8,18,32,18,8,2], valency: [2], electronegativity: 0.9, description: "Glows faintly blue, discovered by Curie.", color: catColor("alkaline-earth") },
  { number: 89, symbol: "Ac", name: "Actinium", mass: 227, category: "actinide", group: 3, period: 7, electrons: [2,8,18,32,18,9,2], valency: [3], electronegativity: 1.1, description: "First of the actinide series.", color: catColor("actinide") },
  { number: 90, symbol: "Th", name: "Thorium", mass: 232.038, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,18,10,2], valency: [4], electronegativity: 1.3, description: "Potential nuclear fuel source.", color: catColor("actinide") },
  { number: 91, symbol: "Pa", name: "Protactinium", mass: 231.036, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,20,9,2], valency: [5], electronegativity: 1.5, description: "Rare radioactive actinide.", color: catColor("actinide") },
  { number: 92, symbol: "U", name: "Uranium", mass: 238.029, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,21,9,2], valency: [6], electronegativity: 1.38, description: "Key element in nuclear power.", color: catColor("actinide") },
  { number: 93, symbol: "Np", name: "Neptunium", mass: 237, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,22,9,2], valency: [5], electronegativity: 1.36, description: "First transuranium element.", color: catColor("actinide") },
  { number: 94, symbol: "Pu", name: "Plutonium", mass: 244, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,24,8,2], valency: [4], electronegativity: 1.28, description: "Used in nuclear weapons and reactors.", color: catColor("actinide") },
  { number: 95, symbol: "Am", name: "Americium", mass: 243, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,25,8,2], valency: [3], electronegativity: 1.3, description: "Used in smoke detectors.", color: catColor("actinide") },
  { number: 96, symbol: "Cm", name: "Curium", mass: 247, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,25,9,2], valency: [3], electronegativity: 1.3, description: "Named after Marie Curie.", color: catColor("actinide") },
  { number: 97, symbol: "Bk", name: "Berkelium", mass: 247, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,27,8,2], valency: [3], electronegativity: 1.3, description: "Named after Berkeley, California.", color: catColor("actinide") },
  { number: 98, symbol: "Cf", name: "Californium", mass: 251, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,28,8,2], valency: [3], electronegativity: 1.3, description: "Strong neutron emitter.", color: catColor("actinide") },
  { number: 99, symbol: "Es", name: "Einsteinium", mass: 252, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,29,8,2], valency: [3], electronegativity: 1.3, description: "Named after Albert Einstein.", color: catColor("actinide") },
  { number: 100, symbol: "Fm", name: "Fermium", mass: 257, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,30,8,2], valency: [3], electronegativity: 1.3, description: "Named after Enrico Fermi.", color: catColor("actinide") },
  { number: 101, symbol: "Md", name: "Mendelevium", mass: 258, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,31,8,2], valency: [3], electronegativity: 1.3, description: "Named after Mendeleev.", color: catColor("actinide") },
  { number: 102, symbol: "No", name: "Nobelium", mass: 259, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,32,8,2], valency: [2,3], electronegativity: 1.3, description: "Named after Alfred Nobel.", color: catColor("actinide") },
  { number: 103, symbol: "Lr", name: "Lawrencium", mass: 266, category: "actinide", group: null, period: 7, electrons: [2,8,18,32,32,8,3], valency: [3], electronegativity: 1.3, description: "Last of the actinides.", color: catColor("actinide") },
  { number: 104, symbol: "Rf", name: "Rutherfordium", mass: 267, category: "transition-metal", group: 4, period: 7, electrons: [2,8,18,32,32,10,2], valency: [4], electronegativity: null, description: "First transactinide element.", color: catColor("transition-metal") },
  { number: 105, symbol: "Db", name: "Dubnium", mass: 268, category: "transition-metal", group: 5, period: 7, electrons: [2,8,18,32,32,11,2], valency: [5], electronegativity: null, description: "Named after Dubna, Russia.", color: catColor("transition-metal") },
  { number: 106, symbol: "Sg", name: "Seaborgium", mass: 269, category: "transition-metal", group: 6, period: 7, electrons: [2,8,18,32,32,12,2], valency: [6], electronegativity: null, description: "Named after Glenn Seaborg.", color: catColor("transition-metal") },
  { number: 107, symbol: "Bh", name: "Bohrium", mass: 270, category: "transition-metal", group: 7, period: 7, electrons: [2,8,18,32,32,13,2], valency: [7], electronegativity: null, description: "Named after Niels Bohr.", color: catColor("transition-metal") },
  { number: 108, symbol: "Hs", name: "Hassium", mass: 277, category: "transition-metal", group: 8, period: 7, electrons: [2,8,18,32,32,14,2], valency: [8], electronegativity: null, description: "Named after Hesse, Germany.", color: catColor("transition-metal") },
  { number: 109, symbol: "Mt", name: "Meitnerium", mass: 278, category: "unknown", group: 9, period: 7, electrons: [2,8,18,32,32,15,2], valency: [3], electronegativity: null, description: "Named after Lise Meitner.", color: catColor("unknown") },
  { number: 110, symbol: "Ds", name: "Darmstadtium", mass: 281, category: "unknown", group: 10, period: 7, electrons: [2,8,18,32,32,16,2], valency: [2], electronegativity: null, description: "Named after Darmstadt, Germany.", color: catColor("unknown") },
  { number: 111, symbol: "Rg", name: "Roentgenium", mass: 282, category: "unknown", group: 11, period: 7, electrons: [2,8,18,32,32,17,2], valency: [1], electronegativity: null, description: "Named after Wilhelm Röntgen.", color: catColor("unknown") },
  { number: 112, symbol: "Cn", name: "Copernicium", mass: 285, category: "unknown", group: 12, period: 7, electrons: [2,8,18,32,32,18,2], valency: [2], electronegativity: null, description: "Named after Copernicus.", color: catColor("unknown") },
  { number: 113, symbol: "Nh", name: "Nihonium", mass: 286, category: "unknown", group: 13, period: 7, electrons: [2,8,18,32,32,18,3], valency: [1], electronegativity: null, description: "Named after Japan (Nihon).", color: catColor("unknown") },
  { number: 114, symbol: "Fl", name: "Flerovium", mass: 289, category: "unknown", group: 14, period: 7, electrons: [2,8,18,32,32,18,4], valency: [2], electronegativity: null, description: "Named after Flerov Lab.", color: catColor("unknown") },
  { number: 115, symbol: "Mc", name: "Moscovium", mass: 290, category: "unknown", group: 15, period: 7, electrons: [2,8,18,32,32,18,5], valency: [1,3], electronegativity: null, description: "Named after Moscow.", color: catColor("unknown") },
  { number: 116, symbol: "Lv", name: "Livermorium", mass: 293, category: "unknown", group: 16, period: 7, electrons: [2,8,18,32,32,18,6], valency: [2], electronegativity: null, description: "Named after Livermore, California.", color: catColor("unknown") },
  { number: 117, symbol: "Ts", name: "Tennessine", mass: 294, category: "unknown", group: 17, period: 7, electrons: [2,8,18,32,32,18,7], valency: [1], electronegativity: null, description: "Named after Tennessee.", color: catColor("unknown") },
  { number: 118, symbol: "Og", name: "Oganesson", mass: 294, category: "unknown", group: 18, period: 7, electrons: [2,8,18,32,32,18,8], valency: [0], electronegativity: null, description: "Heaviest known element.", color: catColor("unknown") },
];

// Build lookup by atomic number
export const elementByNumber: Record<number, Element> = {};
elements.forEach(e => { elementByNumber[e.number] = e; });

// Standard periodic table grid positions
// Row 0-6 = periods 1-7, Row 7 = lanthanides, Row 8 = actinides
export function getGridPosition(el: Element): { row: number; col: number } | null {
  // Lanthanides (57-71) go in row 8
  if (el.number >= 58 && el.number <= 71) {
    return { row: 8, col: el.number - 58 + 3 };
  }
  // Actinides (89-103) go in row 9
  if (el.number >= 90 && el.number <= 103) {
    return { row: 9, col: el.number - 90 + 3 };
  }

  if (el.group === null) return null;

  const col = el.group - 1;
  const row = el.period - 1;
  return { row, col };
}
