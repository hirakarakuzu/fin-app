import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
 import { getSession, setSession, clearSession, registerUser, loginUser, updateUserProfile, changeUserPassword, } from "../lib/auth.js";
  const AuthContext = createContext(null); export function AuthProvider({ children }) { const [user, setUser] = useState(null); 
    const [ready, setReady] = useState(false);
     useEffect(() => { setUser(getSession());
         setReady(true); }, []);
      const register = useCallback(async (name, email, password) => { const newUser = await registerUser({ name, email, password });
       setSession(newUser.id); setUser(newUser); return newUser; 
    },
        []);
         const login = useCallback(async (email, password) => { const loggedIn = await loginUser({ email, password });
          setSession(loggedIn.id); setUser(loggedIn); return loggedIn; }, []);
           const logout = useCallback(() => { clearSession(); setUser(null);

            }, []); const updateProfile = useCallback(async (fields) => { const updated = await updateUserProfile(user.id, fields);
                 setUser(updated); return updated; }, [user]); 
                 const changePassword = useCallback(async (fields) => { return changeUserPassword(user.id, fields); }, [user]);
                  return ( <AuthContext.Provider value={{ user, ready, register, login, logout, updateProfile, changePassword }}> {children} </AuthContext.Provider> );
                 } export function useAuth() { const ctx = useContext(AuthContext); if (!ctx) throw new Error("useAuth, AuthProvider içinde kullanılmalıdır.");
                     return ctx; }