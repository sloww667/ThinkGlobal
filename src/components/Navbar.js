import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2 className="logo">ThinkGlobal</h2>

      <div>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/courses" className="nav-link">Courses</Link>

        <Link to="/login" className="btn-login">Login</Link>
        <Link to="/signup" className="btn-signup">Sign up</Link>
      </div>
    </div>
  );
};

export default Navbar;
