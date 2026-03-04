import React, { useEffect, useState, createContext, useContext } from 'react';
export type UserRole = 'parent' | 'admin';
export interface User {
  name: string;
  email: string;
  role: UserRole;
  username?: string;
  phone?: string;
}
interface AuthContextType {
  user: User | null;
  login: (email: string, role: UserRole, name?: string) => void;
  signup: (data: User) => void;
  logout: () => void;
  isLoading: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: {children: ReactNode;}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Check localStorage on mount
    const storedUser = localStorage.getItem('st_joseph_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse user from local storage');
      }
    }
    setIsLoading(false);
  }, []);
  const login = (email: string, role: UserRole, name: string = 'User') => {
    const newUser: User = {
      name,
      email,
      role
    };
    setUser(newUser);
    localStorage.setItem('st_joseph_user', JSON.stringify(newUser));
  };
  const signup = (data: User) => {
    setUser(data);
    localStorage.setItem('st_joseph_user', JSON.stringify(data));
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem('st_joseph_user');
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isLoading
      }}>

      {children}
    </AuthContext.Provider>);

}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}