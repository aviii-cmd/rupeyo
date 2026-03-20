import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";

/**
 * Game Simulation Page - Neo-Brutalist Gaming Design
 * 
 * Enhanced with:
 * - Larger layout and typography
 * - Auth integration for progress saving
 * - Enhanced interactivity with animations
 */

interface Scenario {
  id: number;
  emoji: string;
  scene: string;
  question: string;
  choices: Array<{
    text: string;
    impact: number;
    feedback: string;
  }>;
}

interface GameResult {
  minScore: number;
  tier: string;
  emoji: string;
  description: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 1,
    emoji: "🎂",
    scene: "Birthday money",
    question: "It's your birthday and relatives gifted you ₹3,000. Your friend group is heading to the mall tomorrow. What do you do?",
    choices: [
      {
        text: "Spend it all at the mall — it's your birthday, yolo!",
        impact: -30,
        feedback: "₹3,000 gone in one afternoon on bubble tea and clothes you'll forget in 2 months. Fun for a day, broke for a month.",
      },
      {
        text: "Save ₹2,000 and spend ₹1,000 at the mall.",
        impact: 30,
        feedback: "You had fun AND kept most of the gift. That ₹2,000 is your first step toward financial freedom.",
      },
    ],
  },
  {
    id: 2,
    emoji: "📱",
    scene: "Tech temptation",
    question: "New iPhone dropped. Your phone works fine. Parents pay 50% if you save the rest (₹25,000). You earn ₹4,000/month part-time. What do you do?",
    choices: [
      {
        text: "Take a loan from a friend and repay over 6 months.",
        impact: -20,
        feedback: "Borrowing for a want = stress for months. Plus, friends + money = drama.",
      },
      {
        text: "Wait 7 months, save ₹4,000/month, buy it debt-free.",
        impact: 25,
        feedback: "You saved patiently, bought without owing anyone, and the price even dropped by then. Double win!",
      },
    ],
  },
  {
    id: 3,
    emoji: "🏏",
    scene: "Fantasy league fever",
    question: "Friend wants you to join a paid fantasy cricket league. Entry fee ₹500. Monthly pocket money is ₹1,500. What do you do?",
    choices: [
      {
        text: "Put in ₹500 — you know cricket better than anyone.",
        impact: -25,
        feedback: "You finished 1,342nd. Fantasy platforms are designed to profit, not you. ₹500 gone faster than a T20 match.",
      },
      {
        text: "Play the free version to test your skills first.",
        impact: 20,
        feedback: "All the fun, zero financial risk. If you're consistently good in free leagues, invest small later.",
      },
    ],
  },
  {
    id: 4,
    emoji: "📚",
    scene: "Side hustle opportunity",
    question: "A classmate offers to teach freelance logo design for ₹800/logo. The course costs ₹2,000. You have ₹3,500 saved. Do you invest?",
    choices: [
      {
        text: "Skip the course — you'll just watch YouTube for free.",
        impact: -10,
        feedback: "YouTube is great but scattered. You spent 3 months with zero structured output. Opportunity cost is real.",
      },
      {
        text: "Pay ₹2,000 for the course. Recover costs in 3 logos.",
        impact: 35,
        feedback: "Investing in yourself = best ROI ever. You covered the course cost in 3 projects and now have a skill that pays forever.",
      },
    ],
  },
  {
    id: 5,
    emoji: "🏦",
    scene: "Savings account moment",
    question: "You've saved ₹5,000 over 3 months. Keep it under your mattress OR open a savings account at 3.5% interest?",
    choices: [
      {
        text: "Keep it under the mattress — banks are complicated.",
        impact: -15,
        feedback: "It earns nothing and is one sneaky cousin away from disappearing. Inflation quietly eats it too.",
      },
      {
        text: "Open a savings account. ₹5,000 × 3.5% = ₹175 free per year.",
        impact: 30,
        feedback: "Free money unlocked! The beginning of compound interest working FOR you. Future you is doing a victory dance.",
      },
    ],
  },
];

const RESULTS: GameResult[] = [
  {
    minScore: 80,
    tier: "Financial Genius",
    emoji: "🏆",
    description: "Smart decisions across the board. You understand delayed gratification, skill investment, and avoiding debt traps. SIP mutual funds await your arrival.",
  },
  {
    minScore: 40,
    tier: "On the Right Track",
    emoji: "📈",
    description: "Good instincts, but a few temptations got you. With a bit more practice, your future self will thank you.",
  },
  {
    minScore: -999,
    tier: "Broke but Wiser",
    emoji: "💸",
    description: "Your wallet took a beating — but you learned these lessons in a game, not real life. Now you know. Now you grow.",
  },
];

export default function Game() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [balance, setBalance] = useState(1000);
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [gameState, setGameState] = useState<"playing" | "result">("playing");
  const [feedback, setFeedback] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [balanceChanged, setBalanceChanged] = useState(false);

  // Load game state from localStorage
  useEffect(() => {
    const savedState = localStorage.getItem("rupeyo_game");
    if (savedState) {
      try {
        const { balance: savedBalance, currentScenarioIndex: savedIndex, totalScore: savedScore } = JSON.parse(savedState);
        setBalance(savedBalance);
        setCurrentScenarioIndex(savedIndex);
        setTotalScore(savedScore);
        if (savedIndex >= SCENARIOS.length) {
          setGameState("result");
        }
      } catch (e) {
        console.error("Failed to load saved game state", e);
      }
    }
  }, []);

  // Save game state to localStorage
  useEffect(() => {
    localStorage.setItem(
      "rupeyo_game",
      JSON.stringify({
        balance,
        currentScenarioIndex,
        totalScore,
      })
    );
  }, [balance, currentScenarioIndex, totalScore]);

  const handleChoice = (choiceIndex: number) => {
    const currentScenario = SCENARIOS[currentScenarioIndex];
    const choice = currentScenario.choices[choiceIndex];

    const newBalance = Math.max(0, balance + choice.impact * 10);
    const newScore = totalScore + choice.impact;

    setBalance(newBalance);
    setTotalScore(newScore);
    setFeedback(choice.feedback);
    setShowFeedback(true);
    setBalanceChanged(true);

    setTimeout(() => {
      if (currentScenarioIndex < SCENARIOS.length - 1) {
        setCurrentScenarioIndex(currentScenarioIndex + 1);
        setShowFeedback(false);
        setBalanceChanged(false);
      } else {
        setGameState("result");
      }
    }, 2500);
  };

  const handleRestart = () => {
    localStorage.removeItem("rupeyo_game");
    setBalance(1000);
    setCurrentScenarioIndex(0);
    setGameState("playing");
    setFeedback("");
    setShowFeedback(false);
    setTotalScore(0);
    setBalanceChanged(false);
  };

  const handleHome = () => {
    setLocation("/");
  };

  if (gameState === "result") {
    const result = RESULTS.find((r) => totalScore >= r.minScore) || RESULTS[RESULTS.length - 1];

    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#2D1B4E", color: "#F5F1E8", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <header style={{ borderBottom: "4px solid #FFD700", padding: "1.5rem", position: "sticky", top: 0, zIndex: 10, backgroundColor: "#2D1B4E", background: "linear-gradient(135deg, #2D1B4E 0%, #3D2B5E 100%)" }}>
          <div style={{ maxWidth: "80rem", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ fontSize: "2.5rem" }}>💰</span>
              <h1 style={{ fontSize: "2rem", fontWeight: "bold", fontFamily: "'Bebas Neue', cursive" }}>RUPEYO</h1>
            </div>
            <button
              onClick={handleHome}
              className="neo-button-outline"
              style={{ padding: "0.75rem 1.5rem", fontSize: "1rem" }}
            >
              HOME
            </button>
          </div>
        </header>

        {/* Result section */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "4rem 1rem" }}>
          <div style={{ maxWidth: "80rem", margin: "0 auto", width: "100%" }}>
            <section className="neo-card" style={{ padding: "3.5rem", textAlign: "center", boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)" }}>
              <div style={{ fontSize: "7rem", marginBottom: "2rem", animation: "bounce 1s infinite" }}>
                {result.emoji}
              </div>

              <h2 style={{ fontSize: "2.75rem", fontWeight: "bold", marginBottom: "1.5rem", fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.05em" }}>
                {result.tier}
              </h2>

              <div style={{ backgroundColor: "rgba(93, 75, 126, 0.3)", border: "4px solid #FF6B35", borderRadius: "0.5rem", padding: "2.5rem", marginBottom: "2.5rem" }}>
                <p style={{ fontSize: "1.25rem", lineHeight: "1.6", marginBottom: "2rem" }}>
                  {result.description}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "2rem" }}>
                  <div style={{ border: "4px solid #FFD700", backgroundColor: "rgba(255, 215, 0, 0.1)", borderRadius: "0.5rem", padding: "2rem" }}>
                    <p style={{ fontSize: "1rem", color: "#D4C9E0", marginBottom: "0.75rem" }}>Final Balance</p>
                    <p style={{ fontSize: "2.5rem", fontWeight: "bold", fontFamily: "'Courier New', monospace", color: "#FFD700" }}>
                      ₹{balance.toLocaleString()}
                    </p>
                  </div>
                  <div style={{ border: "4px solid #FF6B35", backgroundColor: "rgba(255, 107, 53, 0.1)", borderRadius: "0.5rem", padding: "2rem" }}>
                    <p style={{ fontSize: "1rem", color: "#D4C9E0", marginBottom: "0.75rem" }}>Total Score</p>
                    <p style={{ fontSize: "2.5rem", fontWeight: "bold", fontFamily: "'Courier New', monospace", color: "#FF6B35" }}>
                      {totalScore > 0 ? "+" : ""}{totalScore}
                    </p>
                  </div>
                </div>

                <p style={{ fontSize: "1.125rem", color: "#D4C9E0", marginBottom: "2rem" }}>
                  You made it through all 5 scenarios. Your choices revealed how you handle money decisions.
                </p>

                {user && (
                  <p style={{ fontSize: "1rem", color: "#FFD700", marginBottom: "1rem", fontWeight: "600" }}>
                    ✓ Progress saved for {user.email}
                  </p>
                )}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
                <button
                  onClick={handleRestart}
                  className="neo-button"
                  style={{ width: "100%", fontSize: "1.125rem", padding: "1rem" }}
                >
                  PLAY AGAIN
                </button>
                <button
                  onClick={handleHome}
                  className="neo-button-outline"
                  style={{ width: "100%", fontSize: "1.125rem", padding: "1rem" }}
                >
                  BACK HOME
                </button>
              </div>

              <p style={{ fontSize: "1rem", color: "#D4C9E0" }}>
                Your progress has been saved. You can always come back and try different choices.
              </p>
            </section>
          </div>
        </main>
      </div>
    );
  }

  const currentScenario = SCENARIOS[currentScenarioIndex];
  const progressPercentage = ((currentScenarioIndex + 1) / SCENARIOS.length) * 100;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#2D1B4E", color: "#F5F1E8", display: "flex", flexDirection: "column" }}>
      {/* Header with balance and progress */}
      <header style={{ borderBottom: "4px solid #FFD700", padding: "1.5rem", position: "sticky", top: 0, zIndex: 10, backgroundColor: "#2D1B4E", background: "linear-gradient(135deg, #2D1B4E 0%, #3D2B5E 100%)" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ fontSize: "2.5rem" }}>💰</span>
              <h1 style={{ fontSize: "2rem", fontWeight: "bold", fontFamily: "'Bebas Neue', cursive" }}>RUPEYO</h1>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
              <div className={`neo-balance ${balanceChanged ? "animate-color-pulse" : ""}`} style={{ fontSize: "1.75rem", padding: "0.75rem 1.5rem" }}>
                ₹{balance.toLocaleString()}
              </div>
              {user && (
                <div style={{ fontSize: "0.875rem", color: "#FFD700", fontWeight: "600" }}>
                  {user.email}
                </div>
              )}
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div className="neo-progress" style={{ flex: 1 }}>
              <div
                className="neo-progress-fill"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <span style={{ fontWeight: "bold", fontSize: "1.25rem", whiteSpace: "nowrap" }}>
              {currentScenarioIndex + 1}/{SCENARIOS.length}
            </span>
          </div>
        </div>
      </header>

      {/* Main game area */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "3rem 1rem" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", width: "100%" }}>
          {/* Scenario card */}
          <section className="neo-scenario" style={{ opacity: showFeedback ? 0.5 : 1, animation: "slideInUp 0.3s ease-out", boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "2rem", marginBottom: "2rem" }}>
              <span style={{ fontSize: "7rem" }}>
                {currentScenario.emoji}
              </span>
              <div style={{ textAlign: "left" }}>
                <p style={{ fontSize: "1rem", color: "#D4C9E0", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Scenario {currentScenarioIndex + 1}
                </p>
                <h2 style={{ fontSize: "2.25rem", fontWeight: "bold", fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.05em" }}>
                  {currentScenario.scene}
                </h2>
              </div>
            </div>

            <p style={{ fontSize: "1.25rem", marginBottom: "2rem", lineHeight: "1.6" }}>
              {currentScenario.question}
            </p>

            {/* Choice buttons */}
            {!showFeedback && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2rem" }}>
                {currentScenario.choices.map((choice, index) => (
                  <button
                    key={index}
                    onClick={() => handleChoice(index)}
                    className="neo-choice-button"
                    style={{
                      fontSize: "1.125rem",
                      padding: "1.25rem",
                      transition: "all 0.3s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)";
                      e.currentTarget.style.boxShadow = "0 10px 30px rgba(255, 215, 0, 0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {choice.text}
                  </button>
                ))}
              </div>
            )}

            {/* Feedback message */}
            {showFeedback && (
              <div 
                className="neo-feedback"
                style={{ 
                  animation: "slideInDown 0.3s ease-out",
                  borderColor: feedback.includes("gone") || feedback.includes("beating") ? "#FF6B35" : "#00D084",
                  backgroundColor: feedback.includes("gone") || feedback.includes("beating") ? "rgba(255, 107, 53, 0.1)" : "rgba(0, 208, 132, 0.1)",
                  color: feedback.includes("gone") || feedback.includes("beating") ? "#FF6B35" : "#00D084",
                  padding: "1.5rem",
                  fontSize: "1.125rem",
                }}
              >
                <p style={{ fontWeight: "600" }}>
                  {feedback}
                </p>
              </div>
            )}
          </section>

          {/* Tip section */}
          {!showFeedback && (
            <div style={{ marginTop: "2.5rem", border: "4px solid #5D4B7E", borderRadius: "0.5rem", padding: "2rem", backgroundColor: "rgba(93, 75, 126, 0.2)" }}>
              <p style={{ fontSize: "1.125rem", color: "#D4C9E0" }}>
                💡 <span style={{ fontWeight: "bold" }}>Tip:</span> Every choice impacts your balance. Some decisions hurt now but help later. Think about the long-term impact.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: "4px solid #FFD700", padding: "1.5rem", textAlign: "center", color: "#D4C9E0", fontSize: "1rem" }}>
        <p>Your progress is saved automatically. You can close and come back anytime.</p>
      </footer>
    </div>
  );
}
