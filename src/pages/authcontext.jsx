import { useState } from "react";
import { AuthContext } from "./useauth";
import { registerUser, verifyUser } from "./userstore";

const SESSION_KEY = "app_user";

function readSession() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
        return null;
    }
}

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(readSession);

    const startSession = result => {
        if (result.user) {
            localStorage.setItem(SESSION_KEY, JSON.stringify(result.user));
            setUser(result.user);
        }
        return result;
    };

    const register = async (username, password) => startSession(await registerUser(username, password));
    const login = async (username, password) => startSession(await verifyUser(username, password));

    const logout = () => {
        localStorage.removeItem(SESSION_KEY);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
