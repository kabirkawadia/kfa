import {
  ArrowLeft,
  BarChart3,
  BookOpenCheck,
  Brain,
  ChevronRight,
  Dumbbell,
  Flame,
  Gauge,
  Medal,
  RefreshCw,
  Shield,
  Trophy,
} from "lucide-react";
import { useMemo, useState } from "react";
import { questions } from "./data/questions";
import type { AnswerRecord, Category, ProgressStats, Question } from "./types";

type Screen = "dashboard" | "category" | "quiz" | "results" | "review";
type QuizFilter = Category | "Mixed";

const roundSize = 10;
const storageKey = "hoop-iq-progress";
const categories: QuizFilter[] = ["Mixed", "Offense", "Defense", "Rules", "Late Game"];

const emptyCategoryTotals = (): ProgressStats["categoryTotals"] => ({
  Offense: { correct: 0, attempted: 0 },
  Defense: { correct: 0, attempted: 0 },
  Rules: { correct: 0, attempted: 0 },
  "Late Game": { correct: 0, attempted: 0 },
});

const defaultProgress: ProgressStats = {
  bestScore: 0,
  quizzesTaken: 0,
  streak: 0,
  categoryTotals: emptyCategoryTotals(),
};

const categoryMeta: Record<
  QuizFilter,
  {
    description: string;
    icon: typeof Brain;
    className: string;
  }
> = {
  Mixed: {
    description: "10 questions across every skill",
    icon: Brain,
    className: "mixed",
  },
  Offense: {
    description: "Spacing, cuts, screens, shot selection",
    icon: Gauge,
    className: "offense",
  },
  Defense: {
    description: "Closeouts, help, rotations, rebounding",
    icon: Shield,
    className: "defense",
  },
  Rules: {
    description: "Violations, fouls, late-game calls",
    icon: BookOpenCheck,
    className: "rules",
  },
  "Late Game": {
    description: "Clock, fouls, score, possessions",
    icon: Flame,
    className: "late",
  },
};

function loadProgress(): ProgressStats {
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) {
      return defaultProgress;
    }

    const parsed = JSON.parse(stored) as Partial<ProgressStats>;
    return {
      bestScore: parsed.bestScore ?? 0,
      quizzesTaken: parsed.quizzesTaken ?? 0,
      streak: parsed.streak ?? 0,
      categoryTotals: {
        ...emptyCategoryTotals(),
        ...(parsed.categoryTotals ?? {}),
      },
    };
  } catch {
    return defaultProgress;
  }
}

function saveProgress(progress: ProgressStats) {
  window.localStorage.setItem(storageKey, JSON.stringify(progress));
}

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function buildRound(filter: QuizFilter) {
  const pool = filter === "Mixed" ? questions : questions.filter((item) => item.category === filter);
  return shuffle(pool).slice(0, Math.min(roundSize, pool.length));
}

function App() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [progress, setProgress] = useState<ProgressStats>(() => loadProgress());
  const [selectedFilter, setSelectedFilter] = useState<QuizFilter>("Mixed");
  const [roundQuestions, setRoundQuestions] = useState<Question[]>(() => buildRound("Mixed"));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasSavedRound, setHasSavedRound] = useState(false);

  const currentQuestion = roundQuestions[questionIndex];
  const score = answers.filter((answer) => answer.selectedAnswer === answer.question.correctAnswer).length;
  const missedQuestions = answers.filter(
    (answer) => answer.selectedAnswer !== answer.question.correctAnswer,
  );

  const categoryPercentages = useMemo(() => {
    return Object.entries(progress.categoryTotals).map(([category, total]) => ({
      category: category as Category,
      percent: total.attempted === 0 ? 0 : Math.round((total.correct / total.attempted) * 100),
      attempted: total.attempted,
    }));
  }, [progress.categoryTotals]);

  const strongest = categoryPercentages
    .filter((item) => item.attempted > 0)
    .sort((a, b) => b.percent - a.percent)[0];

  const weakest = categoryPercentages
    .filter((item) => item.attempted > 0)
    .sort((a, b) => a.percent - b.percent)[0];

  function startRound(filter = selectedFilter) {
    setSelectedFilter(filter);
    setRoundQuestions(buildRound(filter));
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setHasSavedRound(false);
    setScreen("quiz");
  }

  function selectAnswer(choice: string) {
    if (selectedAnswer) {
      return;
    }

    setSelectedAnswer(choice);
    setAnswers((current) => [
      ...current,
      {
        question: currentQuestion,
        selectedAnswer: choice,
      },
    ]);
  }

  function goToNextQuestion() {
    if (questionIndex + 1 >= roundQuestions.length) {
      finishRound();
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
  }

  function finishRound() {
    if (!hasSavedRound) {
      const completedAnswers = answers;
      const roundScore = completedAnswers.filter(
        (answer) => answer.selectedAnswer === answer.question.correctAnswer,
      ).length;
      const nextTotals = { ...progress.categoryTotals };

      completedAnswers.forEach((answer) => {
        const category = answer.question.category;
        const existing = nextTotals[category];
        nextTotals[category] = {
          attempted: existing.attempted + 1,
          correct:
            existing.correct + (answer.selectedAnswer === answer.question.correctAnswer ? 1 : 0),
        };
      });

      const nextProgress: ProgressStats = {
        bestScore: Math.max(progress.bestScore, roundScore),
        quizzesTaken: progress.quizzesTaken + 1,
        streak: roundScore >= Math.ceil(completedAnswers.length * 0.7) ? progress.streak + 1 : 0,
        categoryTotals: nextTotals,
      };

      setProgress(nextProgress);
      saveProgress(nextProgress);
      setHasSavedRound(true);
    }

    setScreen("results");
  }

  function resetProgress() {
    setProgress(defaultProgress);
    saveProgress(defaultProgress);
  }

  return (
    <main className="app-shell">
      {screen === "dashboard" && (
        <Dashboard
          progress={progress}
          strongest={strongest?.category}
          weakest={weakest?.category}
          onStart={() => startRound("Mixed")}
          onChoose={() => setScreen("category")}
          onReset={resetProgress}
        />
      )}

      {screen === "category" && (
        <CategorySelect
          selectedFilter={selectedFilter}
          onBack={() => setScreen("dashboard")}
          onSelect={setSelectedFilter}
          onStart={() => startRound(selectedFilter)}
        />
      )}

      {screen === "quiz" && currentQuestion && (
        <QuizScreen
          question={currentQuestion}
          questionIndex={questionIndex}
          total={roundQuestions.length}
          selectedAnswer={selectedAnswer}
          onBack={() => setScreen("category")}
          onSelectAnswer={selectAnswer}
          onNext={goToNextQuestion}
        />
      )}

      {screen === "results" && (
        <ResultsScreen
          answers={answers}
          progress={progress}
          onReview={() => setScreen("review")}
          onRetry={() => startRound(selectedFilter)}
          onNewQuiz={() => setScreen("category")}
          onDashboard={() => setScreen("dashboard")}
        />
      )}

      {screen === "review" && (
        <ReviewScreen
          missedQuestions={missedQuestions}
          onBack={() => setScreen("results")}
          onDashboard={() => setScreen("dashboard")}
        />
      )}
    </main>
  );
}

type DashboardProps = {
  progress: ProgressStats;
  strongest?: Category;
  weakest?: Category;
  onStart: () => void;
  onChoose: () => void;
  onReset: () => void;
};

function Dashboard({ progress, strongest, weakest, onStart, onChoose, onReset }: DashboardProps) {
  return (
    <section className="dashboard page-view">
      <TopBar label="Basketball IQ Quiz" title="Hoop IQ" />

      <section className="dashboard-hero">
        <div className="hero-copy">
          <p className="eyebrow">Next round</p>
          <h2>Sharpen your reads before your next run.</h2>
        </div>
        <div className="hero-actions">
          <button className="primary-button" onClick={onStart}>
            <Dumbbell aria-hidden="true" />
            Start Quiz
          </button>
          <button className="secondary-button" onClick={onChoose}>
            Choose Focus
          </button>
        </div>
      </section>

      <section className="stat-grid" aria-label="Progress stats">
        <StatCard icon={Trophy} label="Best Score" value={`${progress.bestScore}/${roundSize}`} />
        <StatCard icon={BarChart3} label="Quizzes Taken" value={progress.quizzesTaken.toString()} />
        <StatCard icon={Flame} label="Hot Streak" value={progress.streak.toString()} />
        <StatCard icon={Medal} label="Strongest" value={strongest ?? "New"} />
      </section>

      <section className="dashboard-layout">
        <div className="panel">
          <div className="section-heading">
            <h2>Training Focus</h2>
            <span>{weakest ? `Needs work: ${weakest}` : "New player"}</span>
          </div>
          <div className="focus-list">
            {categories.slice(1).map((category) => (
              <FocusRow key={category} category={category as Category} progress={progress} />
            ))}
          </div>
        </div>

        <div className="panel court-panel">
          <div className="section-heading">
            <h2>Court Read</h2>
            <span>Defense</span>
          </div>
          <CourtDiagram />
          <p>
            Help on the baseline drive, recover on the pass, and know when the
            clock changes the right decision.
          </p>
        </div>
      </section>

      <button className="text-button" onClick={onReset}>
        <RefreshCw aria-hidden="true" />
        Reset progress
      </button>
    </section>
  );
}

function TopBar({ label, title }: { label: string; title: string }) {
  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
      </div>
      <div className="brand-mark" aria-hidden="true">
        IQ
      </div>
    </header>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Trophy;
  label: string;
  value: string;
}) {
  return (
    <article className="stat-card">
      <Icon aria-hidden="true" />
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function FocusRow({ category, progress }: { category: Category; progress: ProgressStats }) {
  const meta = categoryMeta[category];
  const total = progress.categoryTotals[category];
  const percent = total.attempted === 0 ? 0 : Math.round((total.correct / total.attempted) * 100);
  const Icon = meta.icon;

  return (
    <div className="focus-row">
      <span className={`category-icon ${meta.className}`}>
        <Icon aria-hidden="true" />
      </span>
      <div>
        <strong>{category}</strong>
        <span>{meta.description}</span>
      </div>
      <b>{total.attempted === 0 ? "--" : `${percent}%`}</b>
    </div>
  );
}

function CategorySelect({
  selectedFilter,
  onBack,
  onSelect,
  onStart,
}: {
  selectedFilter: QuizFilter;
  onBack: () => void;
  onSelect: (filter: QuizFilter) => void;
  onStart: () => void;
}) {
  return (
    <section className="page-view narrow">
      <PageHeader eyebrow="Build a round" title="Choose Focus" onBack={onBack} />
      <div className="category-grid">
        {categories.map((category) => {
          const meta = categoryMeta[category];
          const Icon = meta.icon;
          return (
            <button
              className={`category-card ${selectedFilter === category ? "selected" : ""}`}
              key={category}
              onClick={() => onSelect(category)}
            >
              <span className={`category-icon ${meta.className}`}>
                <Icon aria-hidden="true" />
              </span>
              <span>
                <strong>{category === "Mixed" ? "Mixed Quiz" : category}</strong>
                <small>{meta.description}</small>
              </span>
              <ChevronRight aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <section className="panel setup-panel">
        <div className="section-heading">
          <h2>Round Setup</h2>
          <span>Quick</span>
        </div>
        <div className="setting-line">
          <span>Questions</span>
          <strong>{roundSize}</strong>
        </div>
        <div className="setting-line">
          <span>Difficulty</span>
          <strong>Beginner + Intermediate</strong>
        </div>
      </section>

      <button className="primary-button full-width" onClick={onStart}>
        <Dumbbell aria-hidden="true" />
        Start Round
      </button>
    </section>
  );
}

function PageHeader({
  eyebrow,
  title,
  onBack,
}: {
  eyebrow: string;
  title: string;
  onBack: () => void;
}) {
  return (
    <header className="page-header">
      <button className="icon-button" onClick={onBack} aria-label="Go back">
        <ArrowLeft aria-hidden="true" />
      </button>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
    </header>
  );
}

function QuizScreen({
  question,
  questionIndex,
  total,
  selectedAnswer,
  onBack,
  onSelectAnswer,
  onNext,
}: {
  question: Question;
  questionIndex: number;
  total: number;
  selectedAnswer: string | null;
  onBack: () => void;
  onSelectAnswer: (choice: string) => void;
  onNext: () => void;
}) {
  const isAnswered = Boolean(selectedAnswer);

  return (
    <section className="page-view quiz-view">
      <PageHeader eyebrow={`Question ${questionIndex + 1} of ${total}`} title={question.category} onBack={onBack} />
      <div className="progress-track">
        <span style={{ width: `${((questionIndex + 1) / total) * 100}%` }} />
      </div>

      <div className="quiz-layout">
        <section className="panel court-panel">
          <CourtDiagram />
        </section>

        <section className="question-panel">
          <p className="eyebrow">Game read</p>
          <h2>{question.question}</h2>
          <div className="answer-stack">
            {question.choices.map((choice) => {
              const isCorrect = choice === question.correctAnswer;
              const isSelected = choice === selectedAnswer;
              const answerClass =
                isAnswered && isCorrect
                  ? "correct"
                  : isAnswered && isSelected
                    ? "incorrect"
                    : "";

              return (
                <button
                  className={`answer-button ${answerClass}`}
                  disabled={isAnswered}
                  key={choice}
                  onClick={() => onSelectAnswer(choice)}
                >
                  {choice}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <section className="feedback-panel">
              <strong>
                {selectedAnswer === question.correctAnswer ? "Correct read" : "Better read"}
              </strong>
              <p>{question.explanation}</p>
              <button className="primary-button" onClick={onNext}>
                {questionIndex + 1 === total ? "See Results" : "Next Question"}
                <ChevronRight aria-hidden="true" />
              </button>
            </section>
          )}
        </section>
      </div>
    </section>
  );
}

function ResultsScreen({
  answers,
  progress,
  onReview,
  onRetry,
  onNewQuiz,
  onDashboard,
}: {
  answers: AnswerRecord[];
  progress: ProgressStats;
  onReview: () => void;
  onRetry: () => void;
  onNewQuiz: () => void;
  onDashboard: () => void;
}) {
  const score = answers.filter((answer) => answer.selectedAnswer === answer.question.correctAnswer).length;
  const percent = answers.length === 0 ? 0 : Math.round((score / answers.length) * 100);
  const grade =
    percent >= 90
      ? "Floor General"
      : percent >= 70
        ? "Smart Hooper"
        : percent >= 50
          ? "Developing"
          : "Keep Studying";

  const breakdown = Object.entries(progress.categoryTotals).map(([category, total]) => ({
    category: category as Category,
    percent: total.attempted === 0 ? 0 : Math.round((total.correct / total.attempted) * 100),
    attempted: total.attempted,
  }));

  const missedCount = answers.length - score;

  return (
    <section className="page-view narrow">
      <TopBar label="Round complete" title={grade} />
      <section className="score-panel">
        <span className="score-ring">{score}/{answers.length}</span>
        <div>
          <p>{percent}%</p>
          <strong>{score >= 7 ? "Good reads under pressure." : "Keep building the basics."}</strong>
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <h2>Category Breakdown</h2>
          <span>{progress.quizzesTaken} rounds</span>
        </div>
        <div className="meter-list">
          {breakdown.map((item) => (
            <div className="meter-row" key={item.category}>
              <span>{item.category}</span>
              <div className="meter">
                <span style={{ width: `${item.percent}%` }} />
              </div>
              <strong>{item.attempted === 0 ? "--" : `${item.percent}%`}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="panel missed-panel">
        <p className="eyebrow">Needs work</p>
        <h2>{missedCount === 0 ? "Clean round" : `${missedCount} missed reads`}</h2>
        <p>
          {missedCount === 0
            ? "Every answer was correct. Run a new category to keep stretching your game."
            : "Review the missed questions to lock in the decision and the reason behind it."}
        </p>
      </section>

      <div className="action-grid">
        <button className="secondary-button" onClick={onDashboard}>
          Dashboard
        </button>
        <button className="secondary-button" onClick={onRetry}>
          Retry
        </button>
        <button className="secondary-button" onClick={onNewQuiz}>
          New Quiz
        </button>
        <button className="primary-button" onClick={onReview} disabled={missedCount === 0}>
          Review
        </button>
      </div>
    </section>
  );
}

function ReviewScreen({
  missedQuestions,
  onBack,
  onDashboard,
}: {
  missedQuestions: AnswerRecord[];
  onBack: () => void;
  onDashboard: () => void;
}) {
  return (
    <section className="page-view narrow">
      <PageHeader eyebrow="Missed questions" title="Review Reads" onBack={onBack} />
      <div className="review-stack">
        {missedQuestions.length === 0 ? (
          <section className="panel">
            <h2>No missed questions</h2>
            <p className="muted-copy">This round was perfect.</p>
          </section>
        ) : (
          missedQuestions.map((answer) => (
            <article className="review-card" key={answer.question.id}>
              <span className="review-tag">{answer.question.category}</span>
              <h2>{answer.question.question}</h2>
              <div className="review-answer wrong">
                <span>Your answer</span>
                <strong>{answer.selectedAnswer}</strong>
              </div>
              <div className="review-answer right">
                <span>Better answer</span>
                <strong>{answer.question.correctAnswer}</strong>
              </div>
              <p>{answer.question.explanation}</p>
            </article>
          ))
        )}
      </div>
      <button className="primary-button full-width" onClick={onDashboard}>
        Back to Dashboard
      </button>
    </section>
  );
}

function CourtDiagram() {
  return (
    <div className="court" aria-label="Basketball court diagram">
      <span className="rim" />
      <span className="paint" />
      <span className="arc" />
      <span className="player ball">1</span>
      <span className="player help">x</span>
      <span className="player wing">2</span>
    </div>
  );
}

export default App;
