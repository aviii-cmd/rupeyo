import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await signIn(email);
      setEmail("");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "#3D2B5E",
          border: "4px solid #FFD700",
          borderRadius: "0.5rem",
          padding: "2.5rem",
          maxWidth: "28rem",
          width: "90%",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          style={{
            fontSize: "1.875rem",
            fontWeight: "bold",
            marginBottom: "1rem",
            fontFamily: "'Bebas Neue', cursive",
            color: "#FFD700",
          }}
        >
          Sign In to Save Progress
        </h2>

        <p style={{ color: "#D4C9E0", marginBottom: "1.5rem", fontSize: "1rem" }}>
          Enter your email to save your game progress and access it anytime.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            style={{
              padding: "0.875rem 1rem",
              border: "3px solid #FFD700",
              borderRadius: "0.25rem",
              backgroundColor: "#2D1B4E",
              color: "#F5F1E8",
              fontSize: "1rem",
              fontFamily: "'Poppins', sans-serif",
              outline: "none",
              transition: "all 0.3s",
            }}
            onFocus={(e) => {
              e.target.style.boxShadow = "0 0 0 3px rgba(255, 215, 0, 0.3)";
            }}
            onBlur={(e) => {
              e.target.style.boxShadow = "none";
            }}
          />

          {error && (
            <p
              style={{
                color: "#FF6B35",
                fontSize: "0.875rem",
                fontWeight: "600",
                animation: "slideInDown 0.3s ease-out",
              }}
            >
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !email}
            className="neo-button"
            style={{
              width: "100%",
              opacity: isSubmitting || !email ? 0.6 : 1,
              cursor: isSubmitting || !email ? "not-allowed" : "pointer",
            }}
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="neo-button-outline"
            style={{ width: "100%" }}
          >
            Cancel
          </button>
        </form>

        <p style={{ color: "#D4C9E0", fontSize: "0.75rem", marginTop: "1rem", textAlign: "center" }}>
          Your email is only used to save your progress locally.
        </p>
      </div>
    </div>
  );
}
