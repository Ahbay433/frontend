import { Link } from "react-router-dom";

import DarkModeToggle from "../../ui/DarkModeToggle/DarkModeToggle";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">VocaVerse</Link>
      </div>

      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/grammar">Grammar</Link>
        </li>
        <li>
          <Link to="/translate">Translate</Link>
        </li>
        <li>
          <Link to="/quiz">Quiz</Link>
        </li>
        <li>
          <Link to="/games">Games</Link>
        </li>
      </ul>

      <DarkModeToggle />
    </nav>
  );
}

export default Navbar;