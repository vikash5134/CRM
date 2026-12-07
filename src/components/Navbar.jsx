import { NavLink } from "react-router-dom";

function Navbar() {
  const getNavLinkClass = ({ isActive }) => {
    return isActive ? "nav-link active" : "nav-link";
  };

  return (
    <nav className="navbar">
      <span className="nav-brand">👤 User Manager</span>
      <div className="nav-links">
        <NavLink to="/" end className={getNavLinkClass}>
          Users
        </NavLink>
        <NavLink to="/add" className={getNavLinkClass}>
          Add User
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
