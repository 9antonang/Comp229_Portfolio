// Navbar.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, signOut } = useAuth();
  return (
    <nav className="site-nav">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/education">Education</Link>
      <Link to="/services">Services</Link>
      <Link to="/contact">Contact</Link>
      {user?.role === "admin" && <Link to="/admin">Admin</Link>}
      {user ? (
        <>
          <span className="nav-user">{user.name} ({user.role})</span>
          <button type="button" className="nav-button" onClick={signOut}>Sign out</button>
        </>
      ) : (
        <>
          <Link to="/signin">Sign in</Link>
          <Link to="/signup">Sign up</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
