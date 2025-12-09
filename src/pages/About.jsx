export default function About() {
  return (
    <section
      className="py-28 px-6 bg-white dark:bg-[#0f172a] transition"
      id="about"
    >
      <div className="max-w-6xl mx-auto text-center">

        {/* TÍTULO */}
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-10">
          Sobre DeliCreativa ✨
        </h2>

        {/* TEXTO PRINCIPAL */}
        <p className="max-w-3xl mx-auto text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
          En <span className="font-semibold text-primary">DeliCreativa</span> transformamos
          momentos especiales en recuerdos inolvidables. Somos un emprendimiento familiar
          que combina amor, creatividad y dedicación en cada detalle, postre y sorpresa que creamos.
        </p>

        {/* BLOQUES INFORMATIVOS */}
        <div className="mt-20 grid gap-10 md:grid-cols-3">

          <div className="bg-pink-50 dark:bg-[#020617] p-10 rounded-3xl shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-xl font-bold text-primary mb-4">
              💗 Hecho con amor
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Cada creación está hecha de forma artesanal, cuidando cada detalle 
              como si fuera para nuestra propia familia.
            </p>
          </div>

          <div className="bg-pink-50 dark:bg-[#020617] p-10 rounded-3xl shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-xl font-bold text-primary mb-4">
              🎨 Diseños personalizados
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Adaptamos cada pedido a tu estilo, colores y temática para que tu
              sorpresa sea única y especial.
            </p>
          </div>

          <div className="bg-pink-50 dark:bg-[#020617] p-10 rounded-3xl shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-xl font-bold text-primary mb-4">
              ✨ Momentos inolvidables
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Nuestro objetivo es acompañarte en los momentos más importantes
              de tu vida con detalles llenos de emoción.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
