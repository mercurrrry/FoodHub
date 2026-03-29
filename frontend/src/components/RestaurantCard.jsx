export default function RestaurantCard({ r, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        width: "480px",
        height: "370px",
        backgroundColor: "#d6d6d6",
        cursor: "pointer",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        transition: "0.2s",
      }}
    >
      <img
        src={
          r.id_ресторана === 1
            ? "/images/rest1.webp"
            : r.id_ресторана === 2
              ? "/images/rest2.webp"
              : ""
        }
        alt={r.название}
        style={{
          width: "100%",
          height: "250px",
          objectFit: "cover",
          display: "block",
        }}
      />

      <div style={{ padding: "10px" }}>
        <h3
          style={{
            fontFamily: "Courier New",
            margin: "0 0 5px 0",
            fontSize: "26px",
            marginLeft: "3px",
          }}
        >
          {r.название}
        </h3>
        <p
          style={{
            margin: 0,
            color: "#666",
            fontSize: "20px",
            marginLeft: "3px",
          }}
        >
          {r.концепция}
        </p>
      </div>
    </div>
  );
}
