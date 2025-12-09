import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="text-center py-36 px-6 bg-white dark:bg-[#0f172a] transition-colors duration-300">

      {/* TÍTULO */}
      <h2 className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white leading-tight">
        Creamos detalles <span className="text-primary">dulces</span>
        <br /> para momentos inolvidables 💕
      </h2>

      {/* SUBTÍTULO */}
      <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        Repostería, detalles personalizados y cajitas creativas hechas con amor.
      </p>

      {/* TEXTO “NUESTROS TRABAJOS” (CORREGIDO PARA DARK MODE) */}
      <h3 className="mt-14 text-3xl font-bold text-primary dark:text-pink-400">
        Nuestros trabajos 💖
      </h3>

      {/* BOTONES FUNCIONALES */}
      <div className="mt-10 flex justify-center gap-6 flex-wrap">

        <Link
          to="/products"
          className="bg-primary text-white px-8 py-4 rounded-full shadow-lg hover:scale-105 transition inline-block"
        >
          Ver productos
        </Link>

        <Link
          to="/contact"
          className="border border-primary text-primary dark:text-pink-400 px-8 py-4 rounded-full hover:bg-primary hover:text-white shadow-lg hover:scale-105 transition inline-block"
        >
          Contáctanos
        </Link>

      </div>
    </section>
  );
}
