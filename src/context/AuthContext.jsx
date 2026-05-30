import React, { createContext, useState, useEffect, useCallback } from 'react';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('mindcare_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.isLoggedIn) {
          setUser({ name: parsed.name, email: parsed.email, joinDate: parsed.joinDate });
          setIsLoggedIn(true);
        }
      }
    } catch (e) {
      console.error('Auth init error:', e);
    }
    setIsLoading(false);
  }, []);

  const register = useCallback((name, email, password) => {
    return new Promise((resolve, reject) => {
      try {
        // Check if user already exists
        const existing = localStorage.getItem('mindcare_users');
        const users = existing ? JSON.parse(existing) : [];
        
        if (users.find(u => u.email === email.toLowerCase())) {
          reject(new Error('Email sudah terdaftar'));
          return;
        }

        const newUser = {
          name,
          email: email.toLowerCase(),
          password: btoa(password),
          joinDate: new Date().toISOString(),
          isLoggedIn: true
        };

        // Save to users array
        users.push(newUser);
        localStorage.setItem('mindcare_users', JSON.stringify(users));

        // Save current session
        localStorage.setItem('mindcare_user', JSON.stringify(newUser));

        setUser({ name: newUser.name, email: newUser.email, joinDate: newUser.joinDate });
        setIsLoggedIn(true);
        resolve(newUser);
      } catch (e) {
        reject(new Error('Gagal mendaftar. Coba lagi.'));
      }
    });
  }, []);

  const login = useCallback((email, password) => {
    return new Promise((resolve, reject) => {
      try {
        const existing = localStorage.getItem('mindcare_users');
        const users = existing ? JSON.parse(existing) : [];

        const found = users.find(
          u => u.email === email.toLowerCase() && u.password === btoa(password)
        );

        if (!found) {
          reject(new Error('Email atau password salah'));
          return;
        }

        const session = { ...found, isLoggedIn: true };
        localStorage.setItem('mindcare_user', JSON.stringify(session));

        // Update users array
        const updated = users.map(u => 
          u.email === found.email ? session : u
        );
        localStorage.setItem('mindcare_users', JSON.stringify(updated));

        setUser({ name: found.name, email: found.email, joinDate: found.joinDate });
        setIsLoggedIn(true);
        resolve(found);
      } catch (e) {
        reject(new Error('Email atau password salah'));
      }
    });
  }, []);

  const logout = useCallback(() => {
    try {
      const stored = localStorage.getItem('mindcare_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.isLoggedIn = false;
        localStorage.setItem('mindcare_user', JSON.stringify(parsed));
      }
    } catch (e) { /* ignore */ }
    setUser(null);
    setIsLoggedIn(false);
  }, []);

  const updateName = useCallback((newName) => {
    try {
      const stored = localStorage.getItem('mindcare_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.name = newName;
        localStorage.setItem('mindcare_user', JSON.stringify(parsed));

        // Also update in users array
        const existing = localStorage.getItem('mindcare_users');
        if (existing) {
          const users = JSON.parse(existing);
          const updated = users.map(u => 
            u.email === parsed.email ? { ...u, name: newName } : u
          );
          localStorage.setItem('mindcare_users', JSON.stringify(updated));
        }
      }
      setUser(prev => prev ? { ...prev, name: newName } : prev);
    } catch (e) {
      console.error('Update name error:', e);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, isLoading, login, register, logout, updateName }}>
      {children}
    </AuthContext.Provider>
  );
}
