import { NavLink, Outlet } from "react-router";

export default function About() {
    return (
        <>
            <div>
                <p>hello from Layout </p>
            </div>
            <NavLink to="/">Home</NavLink>
            <NavLink to={"/about"}>About</NavLink>
            <main>
                <Outlet />
            </main>
        </>
    );
}
