import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
//import "./register.css";
import "./Register.css";
const Register = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Here you could save form to localStorage or API call

    // Directly redirect to login
    navigate("/login");
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2 className="text-center mb-4">Create Account</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" className="form-control mb-3" placeholder="Full Name" onChange={handleChange} required />
          <input type="tel" name="phone" className="form-control mb-3" placeholder="Phone Number" onChange={handleChange} required />
          <input type="email" name="email" className="form-control mb-3" placeholder="Email" onChange={handleChange} required />
          <input type="password" name="password" className="form-control mb-4" placeholder="Create Password" onChange={handleChange} required />
          <button className="btn btn-primary w-100">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
