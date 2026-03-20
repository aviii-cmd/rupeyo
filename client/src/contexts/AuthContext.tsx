import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  email: string;
  id: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string) => Promise<void>;
  signOut: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("rupeyo_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to load user", e);
      }
    }
    setIsLoading(false);
  }, []);

  const signIn = async (email: string) => {
    // Simple email validation
    if (!email || !email.includes("@")) {
      throw new Error("Please enter a valid email address");
    }

    // Create a simple user ID from email
    const userId = btoa(email).substring(0, 16);
    const newUser: User = { email, id: userId };

    // Save to localStorage
    localStorage.setItem("rupeyo_user", JSON.stringify(newUser));
    setUser(newUser);
  };

  const signOut = () => {
    localStorage.removeItem("rupeyo_user");
    localStorage.removeItem("rupeyo_game");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
