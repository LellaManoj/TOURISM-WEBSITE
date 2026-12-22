
import React, { useState } from "react";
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

                    <img src="../assets/images/logo.png" alt="M3 Logo" />

                    <div className="register-heading">
                        <span className="register-subtitle">WELCOME TO M3 TOURISM</span>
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
