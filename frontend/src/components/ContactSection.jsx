import ContactForm from "./ContactForm";

export default function ContactSection({
  name,
  phone,
  message,
  setName,
  setPhone,
  setMessage,
  handleSubmit,
  handleNameChange,
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        backgroundImage: "url('/images/background.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.4)",
          zIndex: 1,
        }}
      />

      <div
        style={{
          zIndex: 2,
          width: "1030px",
          padding: "30px",
          background: "#d6d6d6",
          borderRadius: "12px",
        }}
      >
        <h2 style={{ marginBottom: "10px", fontSize: "32px" }}>
          Есть вопрос или предложение?
        </h2>

        <p style={{ marginBottom: "20px", color: "#555", fontSize: "20px" }}>
          Оставьте заявку, и мы перезвоним Вам
        </p>

        <ContactForm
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
    </div>
  );
}