"use client";
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const login = (email, password) => {
        setLoading(true);

        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === "test@example.com" && password === "123456") {
                    setUser({ email });
                    setLoading(false);
                    resolve();
                } else {
                    setLoading(false);
                    reject("Invalid email or password");
                }
            }, 1500);
        });
    };

    const signup = (email, password) => {
        setLoading(true);

        return new Promise((resolve) => {
            setTimeout(() => {
                setUser({ email });
                setLoading(false);
                resolve();
            }, 1500);
        });
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider
            value={{ user, login, signup, logout, loading }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => useContext(AuthContext);
