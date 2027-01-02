import { Navigate, useLocation } from "react-router";
import { useAuth } from "../pages/useauth";

export default function RequireLogin({ children }) {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
    }
    return children;
}
