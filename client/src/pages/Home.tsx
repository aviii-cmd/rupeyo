import { useState } from "react";
import { useLocation } from "wouter";
import { AuthModal } from "@/components/AuthModal";
import { useAuth } from "@/contexts/AuthContext";

/**
 * Landing Page - Neo-Brutalist Gaming Design
 * 
 * Enhanced with:
 * - Email authentication for progress saving
 * - Professional styling with larger layout
 * - Increased interactivity and animations
 * - Contact footer with email
 */

export default function Home() {
  const [, setLocation] = useLocation();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, signOut, isAuthenticated } = useAuth();

  const handleStartGame = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    } else {
      setLocation("/game");
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#2D1B4E", color: "#F5F1E8", display: "flex", flexDirection: "column" }}>
      {/* Header with branding and auth */}
      <header style={{ borderBottom: "4px solid #FFD700", padding: "2rem 1rem", background: "linear-gradient(135deg, #2D1B4E 0%, #3D2B5E 100%)" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
              <span style={{ fontSize: "3.5rem" }}>💰</span>
              <h1 style={{ fontSize: "2.75rem", fontWeight: "bold", fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.1em" }}>RUPEYO</h1>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              {isAuthenticated && (
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", backgroundColor: "rgba(255, 215, 0, 0.1)", padding: "0.75rem 1.5rem", borderRadius: "0.5rem", border: "2px solid #FFD700" }}>
                  <span style={{ fontSize: "1.25rem" }}>✓</span>
                  <span style={{ fontSize: "0.875rem", fontWeight: "600" }}>{user?.email}</span>
                </div>
              )}
              {isAuthenticated && (
                <button
                  onClick={signOut}
                  style={{
                    border: "3px solid #FF6B35",
                    backgroundColor: "transparent",
                    color: "#FF6B35",
                    padding: "0.5rem 1rem",
                    fontWeight: "bold",
                    borderRadius: "0.25rem",
                    cursor: "pointer",
                    fontSize: "0.875rem",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#FF6B35";
                    e.currentTarget.style.color = "#2D1B4E";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "#FF6B35";
                  }}
                >
                  Sign Out
                </button>
              )}
            </div>
          </div>
          <p style={{ fontSize: "1.25rem", marginTop: "0.75rem", color: "#D4C9E0", fontFamily: "'Poppins', sans-serif" }}>
            Teen Money Moves — Level Up Your Financial Game
          </p>
        </div>
      </header>

      {/* Main content */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "4rem 1rem" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", width: "100%" }}>
          {/* Hero section */}
          <section className="neo-card" style={{ padding: "3.5rem", marginBottom: "3rem", boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)" }}>
            <div style={{ textAlign: "center" }}>
              {/* Large emoji hero */}
              <div style={{ fontSize: "8rem", marginBottom: "2rem", animation: "bounce 2s infinite", display: "inline-block" }}>
                🎮
              </div>

              <h2 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "1.5rem", fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.05em" }}>
                Make Smart Money Moves
              </h2>

              <p style={{ fontSize: "1.25rem", marginBottom: "2rem", lineHeight: "1.6", color: "#D4C9E0", maxWidth: "50rem", margin: "0 auto 2rem" }}>
                You've got ₹1,000 to start. Five scenarios. Real financial decisions. 
                Can you make choices that build wealth instead of burning cash?
              </p>

              <p style={{ fontSize: "1.125rem", marginBottom: "2.5rem", color: "#D4C9E0", maxWidth: "50rem", margin: "0 auto 2.5rem" }}>
                This isn't a boring lesson—it's a game. Learn how your choices 
                impact your balance. Discover what "financial freedom" really means.
              </p>

              {/* Game features preview */}
              <div style={{ backgroundColor: "rgba(93, 75, 126, 0.3)", border: "4px solid #FF6B35", borderRadius: "0.5rem", padding: "2.5rem", marginBottom: "2.5rem" }}>
                <h3 style={{ fontSize: "1.75rem", fontWeight: "bold", marginBottom: "1.5rem", fontFamily: "'Bebas Neue', cursive" }}>What You'll Face:</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem", textAlign: "left" }}>
                  <div style={{ display: "flex", gap: "1rem", padding: "1rem", backgroundColor: "rgba(255, 215, 0, 0.05)", borderRadius: "0.5rem", border: "2px solid rgba(255, 215, 0, 0.2)", transition: "all 0.3s" }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 215, 0, 0.15)"; e.currentTarget.style.transform = "translateY(-4px)"; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 215, 0, 0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                    <span style={{ fontSize: "2.5rem" }}>🎂</span>
                    <div>
                      <p style={{ fontWeight: "bold", fontSize: "1.125rem" }}>Birthday Money</p>
                      <p style={{ fontSize: "0.95rem", color: "#D4C9E0" }}>Spend it all or save?</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "1rem", padding: "1rem", backgroundColor: "rgba(255, 215, 0, 0.05)", borderRadius: "0.5rem", border: "2px solid rgba(255, 215, 0, 0.2)", transition: "all 0.3s" }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 215, 0, 0.15)"; e.currentTarget.style.transform = "translateY(-4px)"; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 215, 0, 0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                    <span style={{ fontSize: "2.5rem" }}>📱</span>
                    <div>
                      <p style={{ fontWeight: "bold", fontSize: "1.125rem" }}>Tech Temptation</p>
                      <p style={{ fontSize: "0.95rem", color: "#D4C9E0" }}>Borrow or wait?</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "1rem", padding: "1rem", backgroundColor: "rgba(255, 215, 0, 0.05)", borderRadius: "0.5rem", border: "2px solid rgba(255, 215, 0, 0.2)", transition: "all 0.3s" }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 215, 0, 0.15)"; e.currentTarget.style.transform = "translateY(-4px)"; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 215, 0, 0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                    <span style={{ fontSize: "2.5rem" }}>🏏</span>
                    <div>
                      <p style={{ fontWeight: "bold", fontSize: "1.125rem" }}>Fantasy Fever</p>
                      <p style={{ fontSize: "0.95rem", color: "#D4C9E0" }}>Risk or play safe?</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "1rem", padding: "1rem", backgroundColor: "rgba(255, 215, 0, 0.05)", borderRadius: "0.5rem", border: "2px solid rgba(255, 215, 0, 0.2)", transition: "all 0.3s" }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 215, 0, 0.15)"; e.currentTarget.style.transform = "translateY(-4px)"; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgba(255, 215, 0, 0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                    <span style={{ fontSize: "2.5rem" }}>📚</span>
                    <div>
                      <p style={{ fontWeight: "bold", fontSize: "1.125rem" }}>Side Hustle</p>
                      <p style={{ fontSize: "0.95rem", color: "#D4C9E0" }}>Invest or skip?</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleStartGame}
                className="neo-button"
                style={{ width: "100%", maxWidth: "28rem", marginBottom: "1.5rem", fontSize: "1.25rem", padding: "1.25rem" }}
              >
                {isAuthenticated ? "START THE GAME →" : "SIGN IN & PLAY →"}
              </button>

              <p style={{ fontSize: "1rem", color: "#D4C9E0" }}>
                {isAuthenticated ? "Your progress is automatically saved." : "Sign in to save your progress and play anytime."}
              </p>
            </div>
          </section>

          {/* Info section */}
          <section className="neo-card" style={{ padding: "3rem", marginBottom: "3rem", boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)" }}>
            <h3 style={{ fontSize: "2.25rem", fontWeight: "bold", marginBottom: "2rem", fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.05em" }}>How It Works</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div style={{ display: "flex", gap: "1.5rem" }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "3.5rem", width: "3.5rem", borderRadius: "0.5rem", backgroundColor: "#FFD700", color: "#2D1B4E", fontWeight: "bold", border: "3px solid #FFD700", fontSize: "1.5rem", boxShadow: "0 4px 12px rgba(255, 215, 0, 0.3)" }}>
                    1
                  </div>
                </div>
                <div>
                  <h4 style={{ fontWeight: "bold", fontSize: "1.25rem", marginBottom: "0.5rem" }}>Start with ₹1,000</h4>
                  <p style={{ color: "#D4C9E0", fontSize: "1.05rem" }}>
                    Your virtual wallet. Every choice changes your balance.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1.5rem" }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "3.5rem", width: "3.5rem", borderRadius: "0.5rem", backgroundColor: "#FFD700", color: "#2D1B4E", fontWeight: "bold", border: "3px solid #FFD700", fontSize: "1.5rem", boxShadow: "0 4px 12px rgba(255, 215, 0, 0.3)" }}>
                    2
                  </div>
                </div>
                <div>
                  <h4 style={{ fontWeight: "bold", fontSize: "1.25rem", marginBottom: "0.5rem" }}>Face 5 Scenarios</h4>
                  <p style={{ color: "#D4C9E0", fontSize: "1.05rem" }}>
                    Real-world money situations. Pick the choice you'd actually make.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1.5rem" }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "3.5rem", width: "3.5rem", borderRadius: "0.5rem", backgroundColor: "#FFD700", color: "#2D1B4E", fontWeight: "bold", border: "3px solid #FFD700", fontSize: "1.5rem", boxShadow: "0 4px 12px rgba(255, 215, 0, 0.3)" }}>
                    3
                  </div>
                </div>
                <div>
                  <h4 style={{ fontWeight: "bold", fontSize: "1.25rem", marginBottom: "0.5rem" }}>Get Instant Feedback</h4>
                  <p style={{ color: "#D4C9E0", fontSize: "1.05rem" }}>
                    See how each choice impacts your balance. Learn why it matters.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1.5rem" }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "3.5rem", width: "3.5rem", borderRadius: "0.5rem", backgroundColor: "#FFD700", color: "#2D1B4E", fontWeight: "bold", border: "3px solid #FFD700", fontSize: "1.5rem", boxShadow: "0 4px 12px rgba(255, 215, 0, 0.3)" }}>
                    4
                  </div>
                </div>
                <div>
                  <h4 style={{ fontWeight: "bold", fontSize: "1.25rem", marginBottom: "0.5rem" }}>Get Your Result</h4>
                  <p style={{ color: "#D4C9E0", fontSize: "1.05rem" }}>
                    Find out if you're a Financial Genius, On the Right Track, or Broke but Wiser.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Rupeyo section */}
          <section className="neo-card" style={{ padding: "3rem", marginBottom: "3rem", boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)" }}>
            <h3 style={{ fontSize: "2.25rem", fontWeight: "bold", marginBottom: "2rem", fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.05em" }}>Why Rupeyo?</h3>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2rem" }}>
              <div style={{ backgroundColor: "rgba(255, 215, 0, 0.05)", padding: "2rem", borderRadius: "0.5rem", border: "2px solid rgba(255, 215, 0, 0.2)" }}>
                <p style={{ fontSize: "2rem", marginBottom: "1rem" }}>🎯</p>
                <h4 style={{ fontWeight: "bold", fontSize: "1.125rem", marginBottom: "0.75rem" }}>Real Scenarios</h4>
                <p style={{ color: "#D4C9E0", fontSize: "0.95rem" }}>
                  Based on actual money decisions teens face every day.
                </p>
              </div>

              <div style={{ backgroundColor: "rgba(255, 215, 0, 0.05)", padding: "2rem", borderRadius: "0.5rem", border: "2px solid rgba(255, 215, 0, 0.2)" }}>
                <p style={{ fontSize: "2rem", marginBottom: "1rem" }}>🏆</p>
                <h4 style={{ fontWeight: "bold", fontSize: "1.125rem", marginBottom: "0.75rem" }}>No Judgment</h4>
                <p style={{ color: "#D4C9E0", fontSize: "0.95rem" }}>
                  Learn from mistakes in a game, not in real life.
                </p>
              </div>

              <div style={{ backgroundColor: "rgba(255, 215, 0, 0.05)", padding: "2rem", borderRadius: "0.5rem", border: "2px solid rgba(255, 215, 0, 0.2)" }}>
                <p style={{ fontSize: "2rem", marginBottom: "1rem" }}>💡</p>
                <h4 style={{ fontWeight: "bold", fontSize: "1.125rem", marginBottom: "0.75rem" }}>Quick Learning</h4>
                <p style={{ color: "#D4C9E0", fontSize: "0.95rem" }}>
                  5 minutes to understand financial decision-making.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: "4px solid #FFD700", padding: "2.5rem 1rem", backgroundColor: "rgba(0, 0, 0, 0.2)" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem", marginBottom: "2rem" }}>
            <div>
              <h4 style={{ fontWeight: "bold", fontSize: "1.125rem", marginBottom: "1rem", fontFamily: "'Bebas Neue', cursive" }}>About</h4>
              <p style={{ color: "#D4C9E0", fontSize: "0.95rem", lineHeight: "1.6" }}>
                Rupeyo teaches financial literacy through interactive gameplay. Make smart choices and build wealth.
              </p>
            </div>
            <div>
              <h4 style={{ fontWeight: "bold", fontSize: "1.125rem", marginBottom: "1rem", fontFamily: "'Bebas Neue', cursive" }}>Contact</h4>
              <a
                href="mailto:aviral.mishraa222@gmail.com"
                style={{
                  color: "#FFD700",
                  fontSize: "0.95rem",
                  textDecoration: "none",
                  transition: "all 0.3s",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(4px)";
                  e.currentTarget.style.textDecoration = "underline";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.textDecoration = "none";
                }}
              >
                📧 aviral.mishraa222@gmail.com
              </a>
            </div>
            <div>
              <h4 style={{ fontWeight: "bold", fontSize: "1.125rem", marginBottom: "1rem", fontFamily: "'Bebas Neue', cursive" }}>Get Started</h4>
              <button
                onClick={handleStartGame}
                style={{
                  border: "2px solid #FFD700",
                  backgroundColor: "transparent",
                  color: "#FFD700",
                  padding: "0.5rem 1rem",
                  fontWeight: "bold",
                  borderRadius: "0.25rem",
                  cursor: "pointer",
                  fontSize: "0.95rem",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#FFD700";
                  e.currentTarget.style.color = "#2D1B4E";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#FFD700";
                }}
              >
                Play Now →
              </button>
            </div>
          </div>

          <div style={{ borderTop: "2px solid rgba(255, 215, 0, 0.2)", paddingTop: "1.5rem", textAlign: "center", color: "#D4C9E0", fontSize: "0.875rem" }}>
            <p>© 2026 Rupeyo. Made for teens who want to understand money.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}
