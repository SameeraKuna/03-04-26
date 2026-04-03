import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>My Multipage Application</h2>
      <div className="links">
        {/* style={({ isActive }) => ({color: isActive ? "cyan" : "white"})} */}
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")} >Dashboard</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>About</NavLink>
      </div>
    </nav>
  );
}
export default Navbar;
