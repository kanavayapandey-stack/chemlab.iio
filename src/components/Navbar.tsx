import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Beaker, Atom, Grid3X3, FlaskConical, Trophy, Menu, X, Brain } from "lucide-react";

const navItems = [
  { path: "/", label: "Home", icon: Beaker },
  { path: "/lab", label: "Lab", icon: FlaskConical },
  { path: "/periodic-table", label: "Elements", icon: Grid3X3 },
  { path: "/atom-explorer", label: "Atoms", icon: Atom },
  { path: "/challenges", label: "Challenges", icon: Trophy },
  { path: "/quiz", label: "Quiz", icon: Brain },
];

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel rounded-none border-t-0 border-x-0">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-lg tracking-wider">
          <Beaker className="h-6 w-6 text-primary" />
          <span className="neon-text">ChemLab</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                location.pathname === path
                  ? "bg-primary/15 text-primary neon-glow"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass-panel rounded-none border-x-0 animate-fade-in">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                location.pathname === path ? "text-primary bg-primary/10" : "text-muted-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
