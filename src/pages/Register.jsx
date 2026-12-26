
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Register.css";

function Register() {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match!");
            return;
        }

        alert("Registration successful!");
    };

    return (

        <div className="register-page">

            {/* Hero Section */}
            <div className="register-hero">
                <div className="register-hero-overlay"></div>

                <div className="register-hero-content">
                    <span>DISCOVER • EXPLORE • EXPERIENCE</span>
                    <h1>Your Journey Begins Here.</h1>
                    <p>
                        Explore beautiful destinations, experience new cultures
                        and create memories that last a lifetime.
                    </p>
                </div>
            </div>

            {/* Registration Section */}
            <div className="register-content">

                <div className="register-card">

                    {/* M3 Tourism Logo */}
                    <Link to="/" className="register-logo">
                        <svg
                            viewBox="0 0 48 48"
                            width="40"
                            height="40"
                            aria-hidden="true"
                        >
                            <circle cx="31" cy="24" r="9" fill="#ff8a1f" />

                            <path
                                d="M17 36c3-9 3-16 1-22"
                                stroke="#8a5a2b"
                                strokeWidth="3"
                                fill="none"
                            />

                            <path
                                d="M18 14C13 8 7 9 4 15c5-3 9-2 14-1-6 1-9 5-9 11 3-6 6-8 9-11 3 2 6 5 6 10 3-6 1-10-6-10 4-3 9-3 13 0-2-7-9-9-13 0-1-5-5-8-10-8 5 2 7 5 10 8z"
                                fill="#16875a"
                            />

                            <path
                                d="M3 37c9-7 17 4 26-1 6-3 11-4 16-2-7 1-10 8-19 9S11 36 3 37z"
                                fill="#0a6fd1"
                            />
                        </svg>

                        <span>M3-Tourism</span>
                    </Link>

                    <div className="register-heading">
                        <span className="register-subtitle">
                            WELCOME TO M3 TOURISM
                        </span>
                        <h2>Create Your Account</h2>
                        <p>Join us and start planning your next adventure.</p>
                    </div>

                    <form className="register-form" onSubmit={handleSubmit}>

                        {/* Full Name */}
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                required
                                minLength={3}
                                maxLength={50}
                            />
                        </div>

                        {/* Email Address */}
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                required
                                minLength={5}
                                maxLength={100}
                                pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                                title="Please enter a valid email address"
                            />
                        </div>

                        {/* Password */}
                        <div className="form-group">
                            <label>Password</label>

                            <div className="password-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    required
                                    minLength={8}
                                    maxLength={20}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="form-group">
                            <label>Confirm Password</label>

                            <div className="password-wrapper">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    required
                                    minLength={8}
                                    maxLength={20}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="register-btn">
                            Create Account
                        </button>

                        <div className="register-login-link">
                            <p>
                                Already have an account?
                                <a href="/login"> Login</a>
                            </p>
                        </div>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default Register;
