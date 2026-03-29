import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

import FirstViewScreen from "../components/FirstViewScreen";
import SecondViewScreen from "../components/SecondViewScreen";
import ContactSection from "../components/ContactSection";
import ThirdViewScreen from "../components/ThirdViewScreen";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/restaurants")
      .then((res) => setRestaurants(res.data))
      .catch((err) => console.error("Ошибка загрузки:", err));
  }, []);

  const goToRestaurant = (id) => {
    navigate(`/restaurant/${id}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !phone || !message) {
      alert("Заполните все поля");
      return;
    }

    try {
      await api.post("/send-email", {
        name,
        phone,
        message,
      });

      alert("Заявка отправлена!");

      setName("");
      setPhone("");
      setMessage("");
    } catch (error) {
      alert("Ошибка отправки");
    }
  };

  const handleNameChange = (e) => {
    let value = e.target.value;

    value = value.replace(/[^А-Яа-яЁё\s-]/g, "");
    value = value.replace(/\s{2,}/g, " ");

    setName(value);
  };

  return (
    <div>
      <div
        className="main_page"
        style={{
          fontFamily: "Arial",
          background: "#f5f5f5",
          width: "100%",
          margin: "0",
          padding: "0",
          overflowX: "hidden",
        }}
      >
        <FirstViewScreen />

        <SecondViewScreen
          restaurants={restaurants}
          goToRestaurant={goToRestaurant}
        />
      </div>
      <div>
        {" "}
        <ContactSection
          name={name}
          phone={phone}
          message={message}
          setName={setName}
          setPhone={setPhone}
          setMessage={setMessage}
          handleSubmit={handleSubmit}
          handleNameChange={handleNameChange}
        />
      </div>
      <div>
        <ThirdViewScreen restaurants={restaurants}/>
      </div>
    </div>
  );
}
