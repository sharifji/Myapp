import React, { createContext, useState, useContext, ReactNode, useEffect } from "react";

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type Props = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Example: check stored login session
    const checkUser = async () => {
      try {
        // yahan future me AsyncStorage ya Firebase session check kar sakte ho
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);

      // Example API call
      const fakeUser: User = {
        id: "1",
        name: "Sharif",
        email: email,
      };

      setUser(fakeUser);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log("Login Error:", error);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      setLoading(true);

      const newUser: User = {
        id: "2",
        name: name,
        email: email,
      };

      setUser(newUser);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log("Signup Error:", error);
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }

  return context;
};