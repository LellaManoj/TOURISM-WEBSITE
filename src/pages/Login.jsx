
import React, { useState } from "react";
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

                    <img src="../assets/images/logo.png" alt="M3 Logo" />

                    <div className="login-heading">
                        <span className="login-subtitle">WELCOME BACK TO M3 TOURISM</span>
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
