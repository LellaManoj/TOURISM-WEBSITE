        import React from 'react';
        import "../styles/Login.css";

        function Login(){

            return (

                <div className="login-page">
                    
                    <div className="login-card">
                            <img src="../assets/images/logo.png" alt="M3 Logo" />

                            <div className="login-heading">
                                <h2>Welcome Back!</h2>
                          <p>Sign in to continue your journey with us.</p>
                           </div>

                           <div className="login-form">

    <div className="form-group">
        <label>Email Address</label>
        <input
            type="email"
            placeholder="Enter your email address"
        />
    </div>

</div>
                    </div>

                </div>

            );
        }

        export default Login;