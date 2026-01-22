import { Link, Navigate, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const Navigate=useNavigate()
  return (
    <nav className="navbar-container">
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/pending">Pending Tasks</Link>
        <Link to="/Completed">Completed Tasks</Link>
      </div>
      <button className="logout-btn" onClick={()=>{
          localStorage.removeItem("user_details");
          Navigate('/login')
      }}>Logout</button>
    </nav>
  );
};

export default Navbar;
