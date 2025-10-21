import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
//import "./login.css";
import "./Login.css";

const Login = () => {
  const [_email, setEmail] = useState("");
  const [_password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    navigate("/home");
  };
 

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="text-center mb-4">Welcome Back</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="form-control mb-4"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="btn btn-success w-100">Login</button>
        </form>
        <p className="text-center mt-3">
          Don’t have an account? <a href="/">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
