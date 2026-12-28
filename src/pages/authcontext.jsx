import { Children, createContext, useState } from "react";

const AuthContext = createContext(null);

export default function AuthProvider() {
    const [user, setUser] = useState(() => {
        const userData = localStorage.getItem(userData);
        return userData ? JSON.parse(userData) : null;
    });

    const login = userData => {
        // userData can be { name: "Alex", id: "123" } or whatever your form collects
        localStorage.setItem("app_user", JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("app_user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>{Children}</AuthContext.Provider>
    );
}
