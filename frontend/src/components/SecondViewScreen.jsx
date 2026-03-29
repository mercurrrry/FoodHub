import RestaurantCard from "./RestaurantCard";

export default function SecondViewScreen({
  restaurants,
  goToRestaurant,
}) {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        background: "#e8e8e8",
        paddingTop: "60px",
        paddingBottom: "80px",
      }}
    >
      <h1
        style={{
          display: "flex",
          fontFamily: "Courier New",
          justifyContent: "center",
          paddingBottom: "20px",
          fontSize: "42px",
        }}
      >
        Выберите один из наших ресторанов
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "70px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        {restaurants.map((r) => (
          <RestaurantCard
            key={r.id_ресторана}
            r={r}
            onClick={() => goToRestaurant(r.id_ресторана)}
          />
        ))}
      </div>
    </div>
  );
}