import { useRef, useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const form = useRef();
  const [showPopup, setShowPopup] = useState(false);
  const [isError, setIsError] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_yep044m",
        "template_t98t23z",
        form.current,
        "2Sm7Z2cu1eHi1sAHN"
      )
      .then(() => {
        setIsError(false);
        setShowPopup(true);
        form.current.reset();

        setTimeout(() => setShowPopup(false), 3000);
      })
      .catch((error) => {
        console.error(error);
        setIsError(true);
        setShowPopup(true);

        setTimeout(() => setShowPopup(false), 3000);
      });
  };

  return (
    <section className="py-20 px-6 bg-pink-50 dark:bg-[#020617] transition relative">
      <h2 className="text-4xl font-bold text-pink-500 dark:text-pink-400 text-center">
        Contáctanos 💌
      </h2>

      {/* POPUP ANIMADO */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-[#0b1220] text-white px-10 py-6 rounded-2xl text-lg animate-[scaleIn_0.3s_ease] shadow-2xl">
            {isError
              ? "Error al enviar el mensaje 😢"
              : "Mensaje enviado correctamente 💖"}
          </div>
        </div>
      )}

      {/* Animación */}
      <style>{`
        @keyframes scaleIn {
          from {
            transform: scale(0.7);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

      <div className="mt-16 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 bg-white dark:bg-[#0b1220] p-10 rounded-3xl shadow-2xl">

        {/* FORMULARIO */}
        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          <h3 className="text-2xl font-semibold text-gray-700 dark:text-white">
            Envíanos un mensaje
          </h3>

          <input type="text" name="user_name" placeholder="Tu nombre" required
            className="w-full px-5 py-3 rounded-xl border border-pink-200 dark:border-gray-700 bg-white dark:bg-[#020617] text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-400"/>

          <input type="email" name="user_email" placeholder="Tu correo" required
            className="w-full px-5 py-3 rounded-xl border border-pink-200 dark:border-gray-700 bg-white dark:bg-[#020617] text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-400"/>

          <input type="text" name="subject" placeholder="Asunto" required
            className="w-full px-5 py-3 rounded-xl border border-pink-200 dark:border-gray-700 bg-white dark:bg-[#020617] text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-400"/>

          <textarea name="message" placeholder="Escribe tu mensaje..." rows="5" required
            className="w-full px-5 py-3 rounded-xl border border-pink-200 dark:border-gray-700 bg-white dark:bg-[#020617] text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-400"></textarea>

          <button type="submit"
            className="w-full bg-pink-500 text-white py-4 rounded-xl font-semibold hover:bg-pink-600 transition">
            Enviar mensaje 💕
          </button>
        </form>

        {/* INFO */}
        <div className="space-y-8">
          <h3 className="text-2xl font-semibold text-gray-700 dark:text-white">
            Información de contacto
          </h3>

          <a href="mailto:shanti170706@gmail.com" className="flex items-center gap-4 hover:text-pink-500 transition">
            <span className="bg-pink-100 dark:bg-pink-900/30 p-4 rounded-full text-xl">📧</span>
            <p>shanti170706@gmail.com</p>
          </a>

          <a href="https://wa.me/51925269405" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-pink-500 transition">
            <span className="bg-pink-100 dark:bg-pink-900/30 p-4 rounded-full text-xl">📱</span>
            <p>WhatsApp</p>
          </a>

          <a href="https://www.instagram.com/delicreativa_/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-pink-500 transition">
            <span className="bg-pink-100 dark:bg-pink-900/30 p-4 rounded-full text-xl">📸</span>
            <p>@delicreativa</p>
          </a>

          <a href="https://www.google.com/maps/place/Chifa+Polleria+D'Lidia/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-pink-500 transition">
            <span className="bg-pink-100 dark:bg-pink-900/30 p-4 rounded-full text-xl">📍</span>
            <p>Ver ubicación</p>
          </a>
        </div>
      </div>
    </section>
  );
}
