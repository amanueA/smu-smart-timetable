import { useState } from "react";
import { Navigate, useLocation } from "react-router";
import "../style/auth.css";
import { useAuth } from "./useauth";

export default function Auth() {
    const { isAuthenticated, login, register } = useAuth();
    const location = useLocation();
    const [mode, setMode] = useState("login");
    const [roll, setRoll] = useState("");
    const [error, setError] = useState("");
    const [pending, setPending] = useState(false);

    if (isAuthenticated) {
        return <Navigate to={location.state?.from ?? "/user/dashboard"} replace />;
    }

    const switchTo = nextMode => {
        setMode(nextMode);
        setRoll(nextMode === "register" ? "roll-right" : "roll-left");
        setError("");
    };

    const handleSubmit = async (event, action) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setError("");
        setPending(true);
        try {
            const result = await action(data.get("username"), data.get("password"));
            if (result.error) setError(result.error);
        } catch (err) {
            console.error(err);
            setError("Something went wrong. Please try again.");
        } finally {
            setPending(false);
        }
    };

    const errorMessage = error && (
        <p className="error" role="alert">
            {error}
        </p>
    );

    return (
        <>
            <main className="authmain">
                <div className={`circle ${roll}`}></div>

                <section className={`auth ${mode === "login" ? "active" : ""}`}>
                    <div className="container">
                        <p>LOGIN</p>
                        <form onSubmit={e => handleSubmit(e, login)}>
                            <label htmlFor="lUsername">Username</label>
                            <input type="text" name="username" id="lUsername" autoComplete="username" required />
                            <label htmlFor="lPassword">Password</label>
                            <input
                                type="password"
                                name="password"
                                id="lPassword"
                                autoComplete="current-password"
                                required
                            />
                            {errorMessage}
                            <button type="submit" disabled={pending}>
                                Login
                            </button>
                        </form>
                        <button type="button" className="switch" disabled={pending} onClick={() => switchTo("register")}>
                            Register
                        </button>
                    </div>
                </section>
                <section className={`auth ${mode === "register" ? "active" : ""}`}>
                    <div className="container">
                        <p>REGISTER</p>
                        <form onSubmit={e => handleSubmit(e, register)}>
                            <label htmlFor="rUsername">Username</label>
                            <input type="text" name="username" id="rUsername" autoComplete="username" required />
                            <label htmlFor="rPassword">Password</label>
                            <input
                                type="password"
                                name="password"
                                id="rPassword"
                                autoComplete="new-password"
                                required
                            />
                            {errorMessage}
                            <button type="submit" disabled={pending}>
                                Register
                            </button>
                        </form>
                        <button type="button" className="switch" disabled={pending} onClick={() => switchTo("login")}>
                            Login
                        </button>
                    </div>
                </section>
            </main>
        </>
    );
}
