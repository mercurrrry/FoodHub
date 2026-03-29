import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import { useState } from "react";
import Footer from "./Footer";

export default function ThirdViewScreen({ restaurants = [] }) {
  const [rest, setrest] = useState(null);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#e8e8e8",
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
        }}
      >
        <div style={{ width: "50%", height: "100%" }}>
          <YMaps>
            <Map
              defaultState={{
                center: [54.633625, 39.757108],
                zoom: 10,
              }}
              width="100%"
              height="100%"
            >
              {restaurants.map((r) => (
                <Placemark
                  key={r.id_ресторана}
                  geometry={[r.lat, r.lng]}
                  onClick={() => setrest(r)}
                />
              ))}
            </Map>
          </YMaps>
        </div>
        <div style={{ width: "50%", padding: "20px 100px" }}>
          {rest ? (
            <>
              <h2 style={{ fontSize: "36px", fontFamily: "Courier New" }}>
                {rest.название}
              </h2>
              <p style={{ fontSize: "26px", color: "#555" }}>{rest.адрес}</p>
              <p style={{ fontSize: "26px", color: "#555" }}>
                Ежедневно с 11:00 до 23:00
              </p>
              <p
                style={{
                  fontSize: "26px",
                  color: "#cba44d",
                  paddingTop: "30px",
                }}
              >
                Бронирование стола:
              </p>
              <p style={{ fontSize: "26px", color: "#555" }}>{rest.телефон}</p>
              <p
                style={{
                  fontSize: "26px",
                  color: "#cba44d",
                  paddingTop: "30px",
                }}
              >
                Для коммерческих предложений:
              </p>
              <p style={{ fontSize: "26px", color: "#555" }}>{rest.email}</p>
            </>
          ) : (
            <>
              <p
                style={{
                  fontSize: "30px",
                  color: "#000000",
                  fontFamily: "Courier New",
                  fontWeight: "bold",
                }}
              >
                Добро пожаловать в FoodHub — пространство, где еда становится
                мостом между культурами.
              </p>
              <img
                src={"/images/food.png"}
                style={{
                  backgroundColor: "#e8e8e8",
                  height: "150px",
                  weight: "150px",
                }}
              />
              <p
                style={{
                  fontSize: "28px",
                  color: "#cba44d",
                  paddingTop: "40px",
                }}
              >
                Выбери один из наших ресторанов на карте, чтобы увидеть
                информацию о нем
              </p>
            </>
          )}
        </div>
      </div>
      <Footer r={restaurants}/>
    </div>
  );
}
