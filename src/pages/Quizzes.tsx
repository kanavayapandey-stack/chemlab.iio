import { useState, useMemo } from "react";
import { quizQuestions, type QuizQuestion } from "@/data/quizzes";
import { CheckCircle2, XCircle, RotateCcw, Trophy, Zap, Brain, Star, ArrowRight } from "lucide-react";

type Difficulty = "all" | "easy" | "medium" | "hard";

export default function Quizzes() {
  const [difficulty, setDifficulty] = useState<Difficulty>("all");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const questions = useMemo(() => {
    const filtered = difficulty === "all" ? quizQuestions : quizQuestions.filter(q => q.difficulty === difficulty);
    // Shuffle
    return [...filtered].sort(() => Math.random() - 0.5);
  }, [difficulty]);

  const current = questions[currentIdx] as QuizQuestion | undefined;
  const totalQ = questions.length;

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setShowResult(true);
    setAnswered(a => a + 1);

    if (current && idx === current.correctIndex) {
      const pts = current.difficulty === "easy" ? 10 : current.difficulty === "medium" ? 20 : 30;
      setScore(s => s + pts);
      setStreak(s => {
        const next = s + 1;
        if (next > bestStreak) setBestStreak(next);
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentIdx + 1 >= totalQ) {
      setQuizComplete(true);
    } else {
      setCurrentIdx(i => i + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const restart = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswered(0);
    setStreak(0);
    setShowResult(false);
    setQuizComplete(false);
  };

  const percentage = answered > 0 ? Math.round((score / (answered * 30)) * 100) : 0;

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl tracking-wider neon-text">Chemistry Quiz 🧠</h1>
            <p className="text-sm text-muted-foreground mt-1">Test your knowledge!</p>
          </div>
          <div className="flex items-center gap-3">
            {streak >= 3 && (
              <div className="flex items-center gap-1 text-neon-orange animate-pulse-glow">
                <Zap className="h-4 w-4" />
                <span className="text-xs font-display">{streak}🔥</span>
              </div>
            )}
            <div className="glass-panel px-3 py-1.5 flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 text-neon-yellow" />
              <span className="font-display text-sm text-neon-yellow">{score}</span>
            </div>
          </div>
        </div>

        {/* Difficulty selector */}
        <div className="flex gap-2 mb-6">
          {(["all", "easy", "medium", "hard"] as Difficulty[]).map(d => (
            <button
              key={d}
              onClick={() => { setDifficulty(d); restart(); }}
              className={`px-3 py-1.5 rounded-lg font-display text-xs tracking-wider capitalize transition-all ${
                difficulty === d ? "bg-primary/15 text-primary neon-glow" : "glass-panel text-muted-foreground"
              }`}
            >
              {d === "all" ? "All Levels" : d}
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div className="glass-panel p-1 rounded-full mb-6">
          <div
            className="h-1.5 rounded-full bg-primary transition-all duration-500"
            style={{ width: `${((currentIdx + (showResult ? 1 : 0)) / totalQ) * 100}%` }}
          />
        </div>

        {quizComplete ? (
          /* Results screen */
          <div className="glass-panel p-8 text-center animate-scale-in">
            <Trophy className="h-16 w-16 text-neon-yellow mx-auto mb-4" />
            <h2 className="font-display text-xl tracking-wider text-foreground mb-2">Quiz Complete!</h2>
            <div className="text-4xl font-display font-bold neon-text mb-2">{score} pts</div>
            <p className="text-sm text-muted-foreground mb-6">
              {percentage >= 80 ? "🌟 Outstanding! Chemistry genius!" : percentage >= 60 ? "👍 Great job! Keep learning!" : percentage >= 40 ? "📚 Good effort! Review and try again!" : "💪 Don't give up! Practice makes perfect!"}
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="glass-panel p-3">
                <div className="text-lg font-display text-foreground">{answered}</div>
                <div className="text-[10px] text-muted-foreground">Answered</div>
              </div>
              <div className="glass-panel p-3">
                <div className="text-lg font-display text-accent">{percentage}%</div>
                <div className="text-[10px] text-muted-foreground">Accuracy</div>
              </div>
              <div className="glass-panel p-3">
                <div className="text-lg font-display text-neon-orange">{bestStreak}🔥</div>
                <div className="text-[10px] text-muted-foreground">Best Streak</div>
              </div>
            </div>
            <button onClick={restart} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display text-sm tracking-wider bg-primary text-primary-foreground neon-glow hover:scale-105 transition-transform">
              <RotateCcw className="h-4 w-4" /> Play Again
            </button>
          </div>
        ) : current ? (
          /* Question card */
          <div className="glass-panel p-6 animate-fade-in" key={current.id}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground font-display tracking-wider">{current.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-display tracking-wider ${
                  current.difficulty === "easy" ? "bg-accent/15 text-accent" :
                  current.difficulty === "medium" ? "bg-neon-yellow/15 text-neon-yellow" :
                  "bg-neon-orange/15 text-neon-orange"
                }`}>{current.difficulty}</span>
                <span className="text-xs text-muted-foreground">{currentIdx + 1}/{totalQ}</span>
              </div>
            </div>

            <h2 className="text-lg font-medium text-foreground mb-6">{current.question}</h2>

            <div className="space-y-3">
              {current.options.map((opt, i) => {
                let style = "glass-panel text-muted-foreground hover:text-foreground hover:border-primary/30";
                if (showResult) {
                  if (i === current.correctIndex) style = "border-accent bg-accent/10 text-accent";
                  else if (i === selectedAnswer) style = "border-destructive bg-destructive/10 text-destructive";
                  else style = "glass-panel text-muted-foreground/40";
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={showResult}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-3 ${style}`}
                  >
                    <span className="font-display text-xs w-6 h-6 flex items-center justify-center rounded-full bg-muted/50">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-sm">{opt}</span>
                    {showResult && i === current.correctIndex && <CheckCircle2 className="h-4 w-4 ml-auto" />}
                    {showResult && i === selectedAnswer && i !== current.correctIndex && <XCircle className="h-4 w-4 ml-auto" />}
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div className="mt-6 animate-fade-in">
                <div className={`p-4 rounded-xl border ${
                  selectedAnswer === current.correctIndex ? "border-accent/30 bg-accent/5" : "border-neon-orange/30 bg-neon-orange/5"
                }`}>
                  <p className="text-sm font-medium text-foreground mb-1">
                    {selectedAnswer === current.correctIndex ? "✅ Correct!" : "❌ Incorrect"}
                  </p>
                  <p className="text-xs text-muted-foreground">{current.explanation}</p>
                </div>
                <button
                  onClick={nextQuestion}
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-lg font-display text-xs tracking-wider bg-primary text-primary-foreground hover:scale-105 transition-transform"
                >
                  {currentIdx + 1 >= totalQ ? "See Results" : "Next Question"} <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="glass-panel p-6 text-center">
            <p className="text-muted-foreground">No questions available for this difficulty.</p>
          </div>
        )}
      </div>
    </div>
  );
}
