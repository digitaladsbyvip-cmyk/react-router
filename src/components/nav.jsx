import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <NavLink to="/" style={styles.link}>Home</NavLink>
      <NavLink to="/about" style={styles.link}>About</NavLink>
      <NavLink to="/service" style={styles.link}>Service</NavLink>
      <NavLink to="/contact" style={styles.link}>Contact</NavLink>
    </nav>
  );
}

const styles = {
  nav: {
    padding: "15px",
    background: "#222",
    display: "flex",
    gap: "20px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "18px",
  },
};

export default Navbar;