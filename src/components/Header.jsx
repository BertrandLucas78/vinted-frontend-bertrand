import { Link } from "react-router-dom";
import logo from "../assets/Vinted_logo.png";

const Header = () => {
  return (
    <header
      style={{
        borderBottom: "1px solid #ddd",
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "white",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center" }}>
        <img
          src={logo}
          alt="Vinted logo"
          style={{ height: "40px", objectFit: "contain" }}
        />
      </Link>

      {/* Boutons */}
      <nav style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <Link to="/signup">
          <button
            style={{
              padding: "8px 14px",
              borderRadius: "20px",
              border: "1px solid #09b1ba",
              backgroundColor: "white",
              cursor: "pointer",
            }}
          >
            S'inscrire
          </button>
        </Link>

        <Link to="/login">
          <button
            style={{
              padding: "8px 14px",
              borderRadius: "20px",
              border: "1px solid #09b1ba",
              backgroundColor: "white",
              cursor: "pointer",
            }}
          >
            Se connecter
          </button>
        </Link>

        <Link to="/publish">
          <button
            style={{
              padding: "8px 18px",
              borderRadius: "20px",
              border: "none",
              backgroundColor: "#09b1ba",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Vends tes articles
          </button>
        </Link>
      </nav>
    </header>
  );
};

export default Header;

