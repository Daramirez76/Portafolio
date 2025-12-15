import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Placeholder: aquí luego conectas backend / email / API
    console.log("Formulario enviado:", form);

    alert("Mensaje enviado (demo)");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <form className="contactForm" onSubmit={handleSubmit}>
      <div className="formGroup">
        <label>Nombre</label>
        <input
          type="text"
          name="name"
          placeholder="Tu nombre"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="formGroup">
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="tu@email.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="formGroup">
        <label>Asunto</label>
        <input
          type="text"
          name="subject"
          placeholder="Motivo del mensaje (opcional)"
          value={form.subject}
          onChange={handleChange}
        />
      </div>

      <div className="formGroup">
        <label>Mensaje</label>
        <textarea
          name="message"
          placeholder="Cuéntame un poco sobre tu idea o consulta"
          value={form.message}
          onChange={handleChange}
          rows={4}
          required
        />
      </div>

      <button type="submit" className="submitBtn">
        Enviar mensaje
      </button>
    </form>
  );
}
