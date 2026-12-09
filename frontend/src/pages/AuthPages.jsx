import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Login() {
  const { user, login } = useAuth(); const navigate = useNavigate();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace/>;
  async function submit(e) { e.preventDefault(); setError(""); setBusy(true); try { await login(email, password); navigate("/"); } catch (e) { setError(e.response?.data?.message || "Login failed."); } finally { setBusy(false); } }
  return <AuthLayout title="Welcome back." subtitle="Your next chapter is waiting."><form className="auth-form" onSubmit={submit}><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>{error && <p className="error">{error}</p>}<button className="button button-full" disabled={busy}>{busy ? "Signing in..." : "Log in"}</button></form><p className="auth-switch">New to Book Haven? <Link to="/register">Create an account</Link></p></AuthLayout>;
}

export function Register() {
  const { user, register } = useAuth(); const navigate = useNavigate();
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  if (user) return <Navigate to="/" replace/>;
  async function submit(e) { e.preventDefault(); setError(""); setBusy(true); try { await register(name,email,password); navigate("/"); } catch(e) { setError(e.response?.data?.message || "Registration failed."); } finally { setBusy(false); } }
  return <AuthLayout title="Make yourself at home." subtitle="Create an account and start your reading journey."><form className="auth-form" onSubmit={submit}><label>Your name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" minLength="6" value={password} onChange={e=>setPassword(e.target.value)} required/><small>At least 6 characters.</small></label>{error && <p className="error">{error}</p>}<button className="button button-full" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button></form><p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p></AuthLayout>;
}
function AuthLayout({title,subtitle,children}) { return <main className="auth-page"><section className="auth-panel"><p className="eyebrow">BOOK HAVEN</p><h1>{title}</h1><p className="muted">{subtitle}</p>{children}</section></main>; }
