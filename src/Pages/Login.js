import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = ({ setIsLoggedIn }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const usernameRegex = /^.{20,}$/;
    const passwordRegex = /^.{8,}$/;

    const handleLogin = (e) => {
        e.preventDefault();

        if (!usernameRegex.test(username)) {
            setError("Username must be at least 20 characters");
            return;
        }

        if (!passwordRegex.test(password)) {
            setError("Password must be at least 8 characters");
            return;
        }

        setError("");
        setIsLoggedIn(true);
        navigate("/home");
    };

    return (
        <div className="netflix-bg">
            <div className="login-box">
                <h1>Sign In</h1>

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Email or phone number"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {error && <p className="error">{error}</p>}

                    <button type="submit">Sign In</button>
                </form>

                <div className="extra">
                    <p>New to Netflix? <span>Sign up now</span></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
