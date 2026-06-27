import "./Login.css";
import { useState } from "react";
import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email && !password) {
      setError("Invalid Input");
      return;
    }

    if (email && !password) {
      setError("Password not found");
      return;
    }

    if (!email && password) {
      setError("Email / Username not found");
      return;
    }

    setError("");
    alert("Login Successful");
  };

  return (
    <div className="login-container">
      <div className="login-box">

        {error && (
          <div className="error-box">
            <span>{error}</span>

            <button
              type="button"
              className="close-btn"
              onClick={() => setError("")}
            >
              ✕
            </button>
          </div>
        )}

        <h1>Welcome back</h1>

        <form onSubmit={handleSubmit}>

          <div className="input-wrapper">
            <FaUser className="input-icon" />

            <input
              type="email"
              placeholder="Email / Username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-wrapper">
            <FaLock className="input-icon" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={!email || !password}
          >
            Log In
          </button>

          <p className="register-text">
            New User? <span>New Register</span>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;