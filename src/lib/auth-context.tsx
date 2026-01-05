"use client";

import { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  token: string | null;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  isLoading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get token from cookies
    const getTokenFromCookies = () => {
      try {
        const cookies = document.cookie.split('; ');
        const tokenCookie = cookies.find(row => row.startsWith('access_token='));
        return tokenCookie ? decodeURIComponent(tokenCookie.split('=')[1]) : null;
      } catch (error) {
        console.error('Error reading cookies:', error);
        return null;
      }
    };

    const token = getTokenFromCookies();
    console.log('Token from cookies:', token ? `Found (${token.substring(0, 20)}...)` : 'Not found');
    setToken(token);
    setIsLoading(false);
  }, []);

  return (
    <AuthContext.Provider value={{ token, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);