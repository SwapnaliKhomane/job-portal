import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", background: "#222" }}>
      <Link to="/" style={{ color: "#fff", marginRight: "15px" }}>Home</Link>
      <Link to="/saved" style={{ color: "#fff" }}>Saved Jobs</Link>
    </nav>
  );
};

export default Navbar;
