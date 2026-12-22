
import "../styles/Login.css";

import React, { useState } from 'react';

function Login() {

    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Form validation successful!");
    };

    return (

        <div className="login-page">

            <div className="login-card">

                <img src="../assets/images/logo.png" alt="M3 Logo" />

                <div className="login-heading">
                    <h2>Welcome Back!</h2>
                    <p>Sign in to continue your journey with us.</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>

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

                    <div className="forgot-password">
                        <a href="#">Forgot Password?</a>
                    </div>

                    <button type="submit" className="login-btn">
                        Login
                    </button>

                    <div className="login-divider">
                        <span>OR</span>
                    </div>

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

                    <div className="register-link">
                        <p>
                            Don't have an account?
                            <a href="/register"> Register Now</a>
                        </p>
                    </div>

                </form>

            </div>

        </div>

    );
}

export default Login;
