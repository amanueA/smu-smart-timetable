import { Navigate, Route, Routes } from "react-router";
import "./App.css";

import Layout from "./layout";
import Courses from "./pages/cources";
import Deadline from "./pages/deadline";
import Home from "./pages/home";
import Progress from "./pages/progress";
import Settings from "./pages/settings";
import Timetable from "./pages/timetable";

import RequireLogin from "./component/requirelogin.jsx";
import Auth from "./pages/auth";
import Dashboard from "./pages/dashboard";

function App() {
    return (
        <Routes>
            <Route index element={<Home />} />
            <Route path="auth" element={<Auth />} />
            <Route
                path="user"
                element={
                    <RequireLogin>
                        <Layout />
                    </RequireLogin>
                }
            >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="timetable" element={<Timetable />} />
                <Route path="courses" element={<Courses />} />
                <Route path="deadline" element={<Deadline />} />
                <Route path="progress" element={<Progress />} />
                <Route path="settings" element={<Settings />} />

                <Route path="*" element={<h2>Not Found</h2>} />
            </Route>
            <Route path="*" element={<h2>Not Found</h2>} />
        </Routes>
    );
}

export default App;
