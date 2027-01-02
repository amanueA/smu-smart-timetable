import { useAuth } from "./useauth";

export default function Settings() {
    const { user, logout } = useAuth();
    return (
        <>
            <div>
                <p>Logged in as {user.username}</p>
                <button type="button" onClick={logout}>
                    Log out
                </button>
            </div>
        </>
    );
}
