
import React, { useState } from "react";
import api from "../api";
import "../Auth.css";

export default function Auth({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register") {
      if (form.password !== form.confirmPassword) {
        setError("Your passwords do not match.");
        return;
      }

      if (form.password.length < 6) {
        setError("Password must contain at least 6 characters.");
        return;
      }
    }

    setLoading(true);

    try {
      const endpoint =
        mode === "login"
          ? "/auth/login"
          : "/auth/register";

      const payload =
        mode === "login"
          ? {
              email: form.email,
              password: form.password
            }
          : {
              name: form.name,
              email: form.email,
              password: form.password
            };

      const response = await api.post(endpoint, payload);

      localStorage.setItem(
        "bookhaven_token",
        response.data.token
      );

      onAuthenticated(response.data.user);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    setError("");
    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
  };

  return (
    <div className="auth-page">

      <div className="auth-topbar">
        <a href="/" className="auth-brand">
          <span className="brand-symbol">✳</span>
          BOOK HAVEN
        </a>

        <span className="topbar-caption">
          A SANCTUARY FOR EVERY READER
        </span>
      </div>

      <main className="auth-layout">

        <section className="auth-art">

          <div className="art-decoration">❧</div>

          <div className="art-content">
            <p className="art-eyebrow">
              THE ART OF GETTING LOST
            </p>

            <h1>
              Between
              <br />
              the pages,
              <br />
              <em>find yourself.</em>
            </h1>

            <div className="art-line"></div>

            <p className="art-description">
              Every story holds a different world.
              Every reader carries a thousand lives.
              This little corner of the world is yours.
            </p>

            <div className="art-bottom">
              <span>READ. DREAM. REMEMBER.</span>
              <span>✦ EST. FOR READERS ✦</span>
            </div>
          </div>

          <div className="art-number">01 / 02</div>

        </section>

        <section className="auth-form-section">

          <div className="auth-form-container">

            <div className="form-heading">
              <span className="form-flower">✿</span>

              <p className="form-overline">
                {mode === "login"
                  ? "YOUR LIBRARY AWAITS"
                  : "A NEW CHAPTER BEGINS"}
              </p>

              <h2>
                {mode === "login"
                  ? "Welcome back,"
                  : "Join our little"}
                <br />
                <em>
                  {mode === "login"
                    ? "dear reader."
                    : "world of stories."}
                </em>
              </h2>

              <p className="form-subtitle">
                {mode === "login"
                  ? "Come back to the stories you love."
                  : "Create your account and start your reading journey."}
              </p>
            </div>

            <div className="auth-switch">
              <button
                type="button"
                className={mode === "login" ? "selected" : ""}
                onClick={() => changeMode("login")}
              >
                Sign In
              </button>

              <button
                type="button"
                className={mode === "register" ? "selected" : ""}
                onClick={() => changeMode("register")}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">

              {mode === "register" && (
                <div className="field-group">
                  <label htmlFor="name">YOUR NAME</label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="What shall we call you?"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>
              )}

              <div className="field-group">
                <label htmlFor="email">EMAIL ADDRESS</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="field-group">
                <label htmlFor="password">PASSWORD</label>

                <div className="password-field">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    autoComplete={
                      mode === "login"
                        ? "current-password"
                        : "new-password"
                    }
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {mode === "register" && (
                <div className="field-group">
                  <label htmlFor="confirmPassword">
                    CONFIRM PASSWORD
                  </label>

                  <div className="password-field">
                    <input
                      id="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Enter your password again"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      required
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirm(!showConfirm)}
                    >
                      {showConfirm ? "HIDE" : "SHOW"}
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div className="auth-error" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading
                  ? "PLEASE WAIT..."
                  : mode === "login"
                    ? "ENTER THE LIBRARY  →"
                    : "BEGIN YOUR JOURNEY  →"}
              </button>

            </form>

            <div className="auth-footer">
              <span>✧</span>
              <p>
                A quiet place for stories, thoughts
                and everything in between.
              </p>
              <span>✧</span>
            </div>

          </div>

        </section>

      </main>

      <footer className="auth-bottom">
        <span>BOOK HAVEN © 2026</span>
        <span>MADE FOR THE LOVE OF STORIES</span>
      </footer>

    </div>
  );
}
