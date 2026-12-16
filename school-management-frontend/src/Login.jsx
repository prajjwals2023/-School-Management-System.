
import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const endpoint = isRegister ? "register" : "login";

        const body = isRegister
            ? { name, email, password }
            : { email, password };

        try {
            const response = await fetch(
                `http://localhost:8080/api/auth/${endpoint}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(body)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            if (isRegister) {
                setMessage("Registration successful! Please log in.");
                setIsRegister(false);
                setPassword("");
            } else {
                sessionStorage.setItem("token", data.token);
                sessionStorage.setItem("user", JSON.stringify({
                    name: data.name,
                    email: data.email,
                    role: data.role
                }));

                onLogin(data);
            }
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>School Management System</h1>

                <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

                {isRegister && (
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                )}

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    {isRegister ? "Register" : "Login"}
                </button>

                {message && <p className="auth-message">{message}</p>}

                <p>
                    {isRegister
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <span
                        className="auth-toggle"
                        onClick={() => {
                            setIsRegister(!isRegister);
                            setMessage("");
                        }}
                    >
            {isRegister ? " Login" : " Register"}
          </span>
                </p>
            </form>
        </div>
    );
}

export default Login;
