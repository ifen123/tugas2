import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <nav style={styles.nav}>
        <h2 style={{ color: "#fff" }}>☕ Kopi Mantap</h2>
        <div style={styles.menu}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/about" style={styles.link}>About</Link>
          <Link to="/contact" style={styles.link}>Contact</Link>
          <Link to="/login" style={styles.link}>Login</Link>
        </div>
      </nav>

      <div style={styles.page}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    backgroundColor: "#4B2E05",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  menu: {
    display: "flex",
    gap: "20px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  },
  page: {
    padding: "40px",
    textAlign: "center"
  }
};
