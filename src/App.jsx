import { Route, Routes } from "react-router";
import "./App.css";

import Layout from "./layout";
import About from "./pages/about";
import Home from "./pages/home";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="*" element={<h2>Not Found</h2>} />
            </Route>
        </Routes>
    );
}

export default App;
