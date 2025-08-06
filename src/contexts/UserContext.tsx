import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'investor' | 'founder';
  investment_criteria?: {
    industries: string[];
    stages: string[];
    min_amount: number;
    max_amount: number;
    geographic_focus: string[];
  };
  subscription_tier: 'free' | 'basic' | 'premium';
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('startup_catalyst_user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login - in real app, this would call your auth API
    const mockUser: User = {
      id: '1',
      name: 'John Investor',
      email: email,
      role: 'investor',
      investment_criteria: {
        industries: ['FinTech', 'HealthTech', 'AI'],
        stages: ['Seed', 'Series A'],
        min_amount: 10000,
        max_amount: 500000,
        geographic_focus: ['North America', 'Europe']
      },
      subscription_tier: 'premium'
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('startup_catalyst_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('startup_catalyst_user');
  };

  const handleSetUser = (userData: User | null) => {
    setUser(userData);
    setIsAuthenticated(!!userData);
    if (userData) {
      localStorage.setItem('startup_catalyst_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('startup_catalyst_user');
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      setUser: handleSetUser,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
    </UserContext.Provider>
  );
};