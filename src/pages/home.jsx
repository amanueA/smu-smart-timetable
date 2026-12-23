import { NavLink } from "react-router";

export default function Home() {
    return (
        <>
            <div>
                <p>hello from home</p>
                <NavLink to="/user">Click hear to continue</NavLink>
            </div>
        </>
    );
}
