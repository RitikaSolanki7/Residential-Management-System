import React, { useState } from "react";
import "./signin.css";

const Signin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignIn = () => {
        if (!email || !password) {
            alert("Please enter both email and password.");
            return;
        }
        console.log("Email:", email);
        console.log("Password:", password);
        alert(`Welcome! Email: ${email}`);
    };

    return (
        <div className="background-container">
            <div className="auth-card">
                <h2>Societyy</h2>
                <div className="input-field">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="input-field">
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button className="btn" onClick={handleSignIn}>
                    Sign In
                </button>
            </div>
        </div>
    );
};

export default Signin;
