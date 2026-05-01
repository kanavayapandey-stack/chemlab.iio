import { Link } from "react-router-dom";
import { FlaskConical, Grid3X3, Atom, Trophy, ArrowRight, Brain } from "lucide-react";
import heroImg from "@/assets/hero-lab-bg.jpg";

const features = [
  { path: "/lab", icon: FlaskConical, title: "Virtual Lab", desc: "Mix chemicals and watch reactions unfold" },
  { path: "/periodic-table", icon: Grid3X3, title: "Periodic Table", desc: "Explore all 118 elements interactively" },
  { path: "/atom-explorer", icon: Atom, title: "Atom Explorer", desc: "Build and visualize atoms in 3D" },
  { path: "/challenges", icon: Trophy, title: "Challenges", desc: "Complete chemistry missions for points" },
  { path: "/quiz", icon: Brain, title: "Quiz", desc: "Test your chemistry knowledge" },
];

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Chemistry Lab" className="absolute inset-0 w-full h-full object-cover opacity-40" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-wider mb-4 neon-text">
            ChemLab
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-8">
            Your interactive chemistry playground. Mix, explore, and learn with stunning simulations.
          </p>
          <Link
            to="/lab"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-display text-sm tracking-wider bg-primary text-primary-foreground neon-glow transition-all duration-300 hover:scale-105"
          >
            Enter the Lab <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((f, i) => (
            <Link
              key={f.path}
              to={f.path}
              className="glass-panel p-6 group hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <f.icon className="h-10 w-10 mb-4 text-primary transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-display text-sm tracking-wider mb-2 text-foreground">{f.title}</h3>
              <p className="text-xs text-muted-foreground">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
