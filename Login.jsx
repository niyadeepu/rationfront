
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    if (!password) {
      alert("Please enter your password");
      return;
    }

    alert("Login successful! Welcome to RationTrack.");

    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="brand">
          <div className="brand-icon">🌾</div>
          <h1>RationTrack</h1>
          <p>Smart Ration Management System</p>
        </div>

        <div className="login-heading">
          <h2>Welcome Back!</h2>
          <p>Login to check your ration details</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="input-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              placeholder="Enter your 10-digit mobile number"
              value={mobile}
              onChange={(e) =>
                setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="forgot-password">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Password recovery will be available soon.");
              }}
            >
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="login-button">
            Login
          </button>

        </form>

        <div className="register-section">
          <p>Don't have an account?</p>
          <Link to="/register">Create New Account</Link>
        </div>

        <div className="login-footer">
          <p>© 2026 RationTrack | All Rights Reserved</p>
        </div>

      </div>
    </div>
  );
}

export default Login;
