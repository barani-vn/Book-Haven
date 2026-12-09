import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return <header className="topbar"><Link to="/" className="brand">BOOK <span>HAVEN</span></Link>
    <nav><NavLink to="/">Explore</NavLink><NavLink to="/reviews">Reviews</NavLink>{user && <NavLink to="/my-books">My Books</NavLink>}</nav>
    <div className="nav-right">{user ? <><span className="welcome">Hi, {user.name}</span><button className="button button-small button-outline" onClick={logout}>Logout</button></> : <><Link className="nav-login" to="/login">Login</Link><Link className="button button-small" to="/register">Join now</Link></>}</div>
  </header>;
}
