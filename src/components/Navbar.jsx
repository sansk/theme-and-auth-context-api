import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import LoginBtn from "./LoginBtn";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-items">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/blog">Blog</Link>
      </div>
      <div className="right-items">
        <ThemeToggle />
        <LoginBtn />
      </div>
    </nav>
  );
};

export default Navbar;
