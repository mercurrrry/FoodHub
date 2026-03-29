import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <div
      className="header"
      style={{
        background: "#2c2c2c",
        fontFamily: "Courier New",
        height: "100px",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 130px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          color: "white",
          fontSize: "32px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
        onClick={() => navigate("/")}
      >
        FoodHub
      </div>

      <div
        style={{
          display: "flex",
          gap: "80px",
          alignItems: "center",
        }}
      >
        <span style={linkStyle} onClick={() => navigate("/")}>
          Главная
        </span>

        <span style={linkStyle} onClick={() => navigate("/about")}>
          О нас
        </span>

        <span style={linkStyle}>Войти</span>
      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  cursor: "pointer",
  fontSize: "24px",
  fontWeight: "bold",
};