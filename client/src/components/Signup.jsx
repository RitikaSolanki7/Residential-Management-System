import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './signup.css';

const Signup = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const PostData = () => {
        fetch('/Signup', {
            method: "post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, password, email })
        })
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                alert(data.error);
            } else {
                alert(data.message);
                navigate('/signin');
            }
        })
        .catch(error => console.error(error));
    };

    return (
        <div className="background-container">
            <div className="auth card">
                <h2> Signup</h2>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={PostData} className="btn">
                    Signup
                </button>
                <h6>
                    <Link to="/signin">Already have an account?</Link>
                </h6>
            </div>
        </div>
    );
};

export default Signup;
