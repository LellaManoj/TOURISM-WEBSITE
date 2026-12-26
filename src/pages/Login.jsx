
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Login.css";

function Login() {

    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Form validation successful!");
    };

    return (

        <div className="login-page">

            {/* Hero Section */}
            <div className="login-hero">

                <div className="login-hero-overlay"></div>

                <div className="login-hero-content">
                    <span>DISCOVER • EXPLORE • EXPERIENCE</span>
                    <h1>Welcome Back, Traveller!</h1>
                    <p>
                        Your next adventure is just a step away.
                        Sign in and continue exploring the world with us.
                    </p>
                </div>

            </div>

            {/* Login Section */}
            <div className="login-content">

                <div className="login-card">

                    {/* M3 Tourism Logo */}
                    <Link to="/" className="login-logo">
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

                    <div className="login-heading">
                        <span className="login-subtitle">
                            WELCOME BACK TO M3 TOURISM
                        </span>
                        <h2>Sign In to Your Account</h2>
                        <p>Enter your details to continue your journey.</p>
                    </div>

                    <form className="login-form" onSubmit={handleSubmit}>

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
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>

                            </div>

                        </div>

                        {/* Forgot Password */}
                        <div className="forgot-password">
                            <a href="#">Forgot Password?</a>
                        </div>

                        {/* Login Button */}
                        <button type="submit" className="login-btn">
                            Login
                        </button>

                        {/* Divider */}
                        <div className="login-divider">
                            <span>OR</span>
                        </div>

                        {/* Social Login */}
                        <div className="social-login">

                            <button type="button" className="google-btn">
                                <i className="bi bi-google"></i>
                                Continue with Google
                            </button>

                            <button type="button" className="facebook-btn">
                                <i className="bi bi-facebook"></i>
                                Continue with Facebook
                            </button>

                        </div>

                        {/* Register Link */}
                        <div className="register-link">
                            <p>
                                Don't have an account?
                                <a href="/register"> Register Now</a>
                            </p>
                        </div>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default Login;
