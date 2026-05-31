export default function Navbar({ theme, setTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo"></div>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#resume">Resume</a></li>

        </ul>

        <button
          className="theme-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "🌙" : "🌞"}
        </button>
      </div>
    </nav>
  );
}
