import { Link } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  return (
    <nav className="p-4 flex justify-between bg-black text-white">
      <h1>Blog Platform</h1>

      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/editor">Editor</Link>
        <Link to="/admin">Admin</Link>
      </div>

      <div className="flex gap-3">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Navbar;