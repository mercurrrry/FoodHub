import { IMaskInput } from "react-imask";

export default function ContactForm({
  name,
  phone,
  message,
  setName,
  setPhone,
  setMessage,
  handleSubmit,
  handleNameChange,
}) {
  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    boxSizing: "border-box",
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="ФИО"
        style={inputStyle}
        value={name}
        onChange={handleNameChange}
      />

      <IMaskInput
        mask="+7 (000) 000-00-00"
        value={phone}
        onAccept={(value) => setPhone(value)}
        placeholder="+7 (___) ___-__-__"
        style={inputStyle}
      />

      <textarea
        placeholder="Ваш вопрос"
        rows="4"
        style={{ ...inputStyle, resize: "none" }}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Отправить
      </button>

      <p
        style={{
          fontSize: "16px",
          marginTop: "15px",
          color: "#777",
          textAlign: "center",
        }}
      >
        Оставляя заявку, Вы соглашаетесь на обработку персональных данных
      </p>
    </form>
  );
}
