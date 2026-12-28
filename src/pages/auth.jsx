import "../style/auth.css";
export default function Auth() {
    return (
        <>
            <main className="authmain">
                <div className="circle"></div>

                <section className="auth active ">
                    <div className="container">
                        <p>LOGIN</p>
                        <form action="">
                            <input type="text" name="login-Username" placeholder="Username" id="lUsername" />

                            <input type="password" placeholder="Password" name="Login-Password" id="lPassword" />
                            <button type="submit">Submit</button>
                        </form>
                        <button className="switch">Register</button>
                    </div>
                </section>
                <section className="auth ">
                    <div className="container">
                        <form action="">
                            <label htmlFor="rUsername">Username</label>
                            <input type="text" name="" id="rUsername" />
                            <label htmlFor="rPassword">Password</label>

                            <input type="password" name="" id="rPassword" />
                            <button type="submit">Submit</button>
                        </form>
                        <button className="switch">Login</button>
                    </div>
                </section>
            </main>
        </>
    );
}
