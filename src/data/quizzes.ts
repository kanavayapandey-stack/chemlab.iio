export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
}

export const quizQuestions: QuizQuestion[] = [
  // General Chemistry
  { id: "q1", question: "What is the chemical symbol for Gold?", options: ["Go", "Gd", "Au", "Ag"], correctIndex: 2, explanation: "Au comes from the Latin word 'Aurum' meaning gold.", difficulty: "easy", category: "Elements" },
  { id: "q2", question: "How many electrons does a neutral Carbon atom have?", options: ["4", "6", "8", "12"], correctIndex: 1, explanation: "Carbon has atomic number 6, so it has 6 electrons.", difficulty: "easy", category: "Atomic Structure" },
  { id: "q3", question: "What type of bond shares electrons between atoms?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], correctIndex: 1, explanation: "Covalent bonds involve the sharing of electron pairs between atoms.", difficulty: "easy", category: "Bonding" },
  { id: "q4", question: "What is the pH of a neutral solution?", options: ["0", "5", "7", "14"], correctIndex: 2, explanation: "A pH of 7 is neutral — neither acidic nor basic.", difficulty: "easy", category: "Acids & Bases" },
  { id: "q5", question: "Which gas makes up about 78% of Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], correctIndex: 2, explanation: "Nitrogen (N₂) makes up approximately 78% of the atmosphere.", difficulty: "easy", category: "Elements" },

  // Medium
  { id: "q6", question: "What is the product of HCl + NaOH?", options: ["NaCl + H₂O", "NaH + ClO", "HNaCl + O₂", "Na₂O + HCl"], correctIndex: 0, explanation: "This is a classic neutralization: acid + base → salt + water.", difficulty: "medium", category: "Reactions" },
  { id: "q7", question: "Which element has the highest electronegativity?", options: ["Oxygen", "Nitrogen", "Chlorine", "Fluorine"], correctIndex: 3, explanation: "Fluorine has the highest electronegativity at 3.98 on the Pauling scale.", difficulty: "medium", category: "Periodic Trends" },
  { id: "q8", question: "What is the electron configuration of Sodium (Na)?", options: ["2, 8, 1", "2, 8, 2", "2, 7, 2", "2, 8, 3"], correctIndex: 0, explanation: "Sodium has 11 electrons: 2 in the first shell, 8 in the second, 1 in the third.", difficulty: "medium", category: "Atomic Structure" },
  { id: "q9", question: "In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, what type of reaction is this?", options: ["Decomposition", "Combination", "Single Displacement", "Double Displacement"], correctIndex: 2, explanation: "Zinc replaces copper because zinc is more reactive (higher in the activity series).", difficulty: "medium", category: "Reactions" },
  { id: "q10", question: "What is the molecular formula of water?", options: ["HO", "H₂O", "H₂O₂", "OH⁻"], correctIndex: 1, explanation: "Water consists of two hydrogen atoms bonded to one oxygen atom.", difficulty: "easy", category: "Molecules" },
  { id: "q11", question: "Which subatomic particle has no charge?", options: ["Proton", "Electron", "Neutron", "Positron"], correctIndex: 2, explanation: "Neutrons are electrically neutral particles found in the nucleus.", difficulty: "easy", category: "Atomic Structure" },
  { id: "q12", question: "What happens to atomic radius as you go across a period (left to right)?", options: ["Increases", "Decreases", "Stays the same", "Doubles"], correctIndex: 1, explanation: "Increasing nuclear charge pulls electrons closer, decreasing atomic radius.", difficulty: "medium", category: "Periodic Trends" },
  { id: "q13", question: "What gas is produced when metals react with acids?", options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon Dioxide"], correctIndex: 2, explanation: "Metals + acids → salt + hydrogen gas (H₂).", difficulty: "medium", category: "Reactions" },
  { id: "q14", question: "Which of these is a noble gas?", options: ["Chlorine", "Nitrogen", "Argon", "Oxygen"], correctIndex: 2, explanation: "Argon is in Group 18 (noble gases) with a full outer shell.", difficulty: "easy", category: "Elements" },
  { id: "q15", question: "What is the valency of Carbon?", options: ["1", "2", "3", "4"], correctIndex: 3, explanation: "Carbon has 4 valence electrons and forms 4 bonds.", difficulty: "easy", category: "Bonding" },

  // Hard
  { id: "q16", question: "What is the hybridization of carbon in methane (CH₄)?", options: ["sp", "sp²", "sp³", "sp³d"], correctIndex: 2, explanation: "Carbon in methane has sp³ hybridization with tetrahedral geometry.", difficulty: "hard", category: "Bonding" },
  { id: "q17", question: "Which element is a liquid at room temperature?", options: ["Mercury", "Sodium", "Iron", "Lead"], correctIndex: 0, explanation: "Mercury (Hg) is the only metal that is liquid at standard conditions.", difficulty: "medium", category: "Elements" },
  { id: "q18", question: "What is Avogadro's number approximately?", options: ["6.02 × 10²³", "3.14 × 10²³", "6.02 × 10²⁰", "1.66 × 10⁻²⁷"], correctIndex: 0, explanation: "Avogadro's number defines the number of particles in one mole.", difficulty: "hard", category: "General" },
  { id: "q19", question: "In an exothermic reaction, energy is:", options: ["Absorbed", "Released", "Destroyed", "Created"], correctIndex: 1, explanation: "Exothermic reactions release energy (heat) to the surroundings.", difficulty: "medium", category: "Reactions" },
  { id: "q20", question: "What is the strongest type of intermolecular force?", options: ["London dispersion", "Dipole-dipole", "Hydrogen bonding", "Ion-dipole"], correctIndex: 3, explanation: "Ion-dipole forces (between ions and polar molecules) are the strongest intermolecular forces.", difficulty: "hard", category: "Bonding" },
  { id: "q21", question: "How many protons does Uranium-238 have?", options: ["238", "146", "92", "184"], correctIndex: 2, explanation: "Uranium always has 92 protons. 238 is the mass number (protons + neutrons).", difficulty: "hard", category: "Atomic Structure" },
  { id: "q22", question: "Which element was discovered by Marie Curie?", options: ["Uranium", "Radium", "Radon", "Ruthenium"], correctIndex: 1, explanation: "Marie Curie discovered Radium and Polonium in 1898.", difficulty: "medium", category: "Elements" },
  { id: "q23", question: "What is the oxidation state of oxygen in most compounds?", options: ["-1", "-2", "+2", "0"], correctIndex: 1, explanation: "Oxygen almost always has an oxidation state of -2 (except in peroxides and OF₂).", difficulty: "hard", category: "Reactions" },
  { id: "q24", question: "Which acid is found in your stomach?", options: ["Sulfuric acid", "Nitric acid", "Hydrochloric acid", "Acetic acid"], correctIndex: 2, explanation: "The stomach produces HCl (hydrochloric acid) for digestion, with a pH of 1.5-3.5.", difficulty: "easy", category: "Acids & Bases" },
  { id: "q25", question: "What is the shape of a water molecule?", options: ["Linear", "Trigonal planar", "Bent/V-shaped", "Tetrahedral"], correctIndex: 2, explanation: "Water has a bent shape due to two lone pairs on oxygen, with a bond angle of 104.5°.", difficulty: "medium", category: "Molecules" },
];
