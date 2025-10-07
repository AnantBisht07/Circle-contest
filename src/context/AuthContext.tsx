import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CircleMember } from '../types/circle';

interface User {
  email: string;
  accessToken?: string;
  memberData?: CircleMember;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, accessToken?: string, memberData?: CircleMember) => void;
  logout: () => void;
  updateMemberData: (memberData: CircleMember) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'circle_auth_user';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
  }, []);

  const login = (email: string, accessToken?: string, memberData?: CircleMember) => {
    const newUser: User = { email, accessToken, memberData };
    setUser(newUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
  };

  const logout = () => {
    console.log('🚪 AuthContext: Logging out user');
    console.log('🗑️ Clearing user state and localStorage');
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    console.log('✅ AuthContext: Logout complete');
  };

  const updateMemberData = (memberData: CircleMember) => {
    if (user) {
      const updatedUser = { ...user, memberData };
      setUser(updatedUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        updateMemberData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
