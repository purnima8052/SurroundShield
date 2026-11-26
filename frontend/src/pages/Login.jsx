import { useState } from "react";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    // Frontend demo authentication
    if (
      email === "admin@surroundshield.com" &&
      password === "admin123"
    ) {
      onLogin();
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="login-page">

      {/* Background decoration */}

      <div className="login-glow glow-one"></div>
      <div className="login-glow glow-two"></div>


      <div className="login-container">

        {/* Left Side */}

        <div className="login-info">

          <div className="login-brand">

            <div className="login-logo">
              <ShieldCheck size={30} />
            </div>

            <div>
              <h1>SurroundShield</h1>
              <span>Intelligent Vehicle Safety</span>
            </div>

          </div>


          <div className="login-intro">

            <span className="login-label">
              SMART ROAD SAFETY SYSTEM
            </span>

            <h2>
              Monitor the road.
              <br />
              <span>Protect every journey.</span>
            </h2>

            <p>
              An intelligent visual monitoring system designed
              to detect surrounding objects, analyze movement
              and provide risk-based safety alerts.
            </p>

          </div>


          <div className="login-features">

            <div>
              <span className="feature-icon">01</span>

              <div>
                <strong>Object Detection</strong>
                <p>Identify surrounding road objects.</p>
              </div>
            </div>


            <div>
              <span className="feature-icon">02</span>

              <div>
                <strong>Risk Analysis</strong>
                <p>Analyze distance and closing behaviour.</p>
              </div>
            </div>


            <div>
              <span className="feature-icon">03</span>

              <div>
                <strong>Smart Alerts</strong>
                <p>Receive timely safety warnings.</p>
              </div>
            </div>

          </div>

        </div>


        {/* Right Side - Login Form */}

        <div className="login-card">

          <div className="login-card-header">

            <div className="mobile-logo">
              <ShieldCheck size={27} />
            </div>

            <h2>Welcome back</h2>

            <p>
              Sign in to access your safety dashboard.
            </p>

          </div>


          <form onSubmit={handleLogin}>

            {/* Email */}

            <div className="input-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="input-wrapper">

                <Mail size={18} />

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

              </div>

            </div>


            {/* Password */}

            <div className="input-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">

                <Lock size={18} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>

              </div>

            </div>


            {/* Remember / Forgot */}

            <div className="login-options">

              <label className="remember">

                <input type="checkbox" />

                <span>Remember me</span>

              </label>

              <button
                type="button"
                className="forgot-button"
              >
                Forgot password?
              </button>

            </div>


            {/* Error */}

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}


            {/* Login */}

            <button
              type="submit"
              className="login-button"
            >

              <span>Sign in</span>

              <ArrowRight size={18} />

            </button>

          </form>


          <div className="login-footer">

            <span>
              SurroundShield Safety System
            </span>

            <span>
              v1.0
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;