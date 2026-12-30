
import { useState } from "react";
import "./Register.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    rationCard: "",
    password: "",
    confirmPassword: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.mobile)) {
      alert("Enter a valid 10-digit mobile number");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Registration form submitted successfully!");
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <h1>🌾 RationTrack</h1>
        <h3>Create Account</h3>
        <p>Register to access ration services</p>

        <label>Full Name</label>
        <input name="name" placeholder="Enter your name" value={form.name} onChange={handleChange} required />

        <label>Mobile Number</label>
        <input name="mobile" type="tel" placeholder="10-digit mobile number" value={form.mobile} onChange={handleChange} maxLength="10" required />

        <label>Ration Card Number</label>
        <input name="rationCard" placeholder="Enter ration card number" value={form.rationCard} onChange={handleChange} required />

        <label>Password</label>
        <input name="password" type="password" placeholder="Create password" value={form.password} onChange={handleChange} required />

        <label>Confirm Password</label>
        <input name="confirmPassword" type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={handleChange} required />

        <label>Address</label>
        <textarea name="address" placeholder="Enter your address" value={form.address} onChange={handleChange} required />

        <button type="submit">Register</button>

        <p className="login-link">
          Already have an account? <a href="/">Login here</a>
        </p>
      </form>
    </div>
  );
}

export default Register;
