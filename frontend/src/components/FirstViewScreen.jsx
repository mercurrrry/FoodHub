import Header from "./Header";

export default function FirstViewScreen() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundImage: "url('/images/13.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "white",
      }}
    >
      <Header />
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
          }}
        />

        <div style={{ zIndex: 2 }}>
          <p style={{ fontSize: "26px", marginBottom: "10px" }}>
            Сеть ресторанов
          </p>
          <h1
            style={{
              fontSize: "88px",
              margin: 0,
              fontFamily: "Courier New",
            }}
          >
            FoodHub
          </h1>

          <p style={{ fontSize: "30px", marginTop: "15px", }}>
            Итальянская, средиземноморская и русская кухни
          </p>
        </div>
      </div>
    </div>
  );
}
