export default function Footer(r) {
  return (
    <div
      className="footer"
      style={{
        background: "#2c2c2c",
        fontFamily: "Courier New",
        height: "130px",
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
      >
        FoodHub
      </div>

      <div>
        <a
          href="https://disk.yandex.ru/i/1WKodTJJQ-H8Qw"
          target="_blank"
          style={{
            color: "white",
            cursor: "pointer",
            fontSize: "24px",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          Политика конфиденциальности
        </a>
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
