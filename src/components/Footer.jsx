import { Link } from "react-router-dom";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-300 pt-20 pb-12 mt-24">

      <div className="max-w-7xl mx-auto px-6 grid gap-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Marca */}
        <div className="space-y-5">
          <h2 className="text-3xl font-extrabold text-pink-400 tracking-wide">
            DeliCreativa
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Creamos detalles dulces y personalizados con amor, dedicación y creatividad.
            Convertimos momentos especiales en recuerdos inolvidables.
          </p>

          {/* Redes sociales (opcional, elegante pero sutil) */}
          <div className="flex gap-4 text-xl pt-2">
            <span className="hover:text-pink-400 transition cursor-pointer">💗</span>
            <span className="hover:text-pink-400 transition cursor-pointer">🎀</span>
            <span className="hover:text-pink-400 transition cursor-pointer">🍰</span>
          </div>
        </div>

        {/* Enlaces útiles */}
        <div>
          <h3 className="text-white font-semibold mb-6 tracking-widest uppercase text-xs">
            Enlaces útiles
          </h3>
          <ul className="space-y-4 text-sm">
            <li>
              <Link
                to="/about"
                onClick={scrollToTop}
                className="hover:text-pink-400 transition hover:pl-1"
              >
                Sobre nosotros
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                onClick={scrollToTop}
                className="hover:text-pink-400 transition hover:pl-1"
              >
                Productos
              </Link>
            </li>
            <li>
              <Link
                to="/team"
                onClick={scrollToTop}
                className="hover:text-pink-400 transition hover:pl-1"
              >
                Nuestro equipo
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={scrollToTop}
                className="hover:text-pink-400 transition hover:pl-1"
              >
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        {/* Proyectos / Sistemas */}
        <div>
          <h3 className="text-white font-semibold mb-6 tracking-widest uppercase text-xs">
            Mis proyectos
          </h3>
          <ul className="space-y-4 text-sm">
            <li>
              <a href="https://tu-sistema-inventario.com" target="_blank" rel="noreferrer"
                 className="hover:text-pink-400 transition hover:pl-1">
                Sistema de Inventario
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-400 transition hover:pl-1">
                Sistema de Compras
              </a>
            </li>
            <li>
              <a href="https://shantalms.github.io/HTML5-CCS/" target="_blank" rel="noreferrer"
                 className="hover:text-pink-400 transition hover:pl-1">
                Mi Primer Proyecto
              </a>
            </li>
            <li>
              <a href="https://portafolio-shantal.vercel.app/" target="_blank" rel="noreferrer"
                 className="hover:text-pink-400 transition hover:pl-1">
                Mi Portafolio
              </a>
            </li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="text-white font-semibold mb-6 tracking-widest uppercase text-xs">
            Contacto
          </h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-center gap-2 hover:text-pink-400 transition">
              📧 <span>shanti170706@gmail.com</span>
            </li>
            <li className="flex items-center gap-2 hover:text-pink-400 transition">
              📱 <span>+51 925 269 405</span>
            </li>
            <li className="flex items-center gap-2 hover:text-pink-400 transition">
              📍 <span>Quilmaná - Cañete</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Línea final */}
      <div className="border-t border-gray-800 mt-16 pt-6 text-center text-xs text-gray-500 tracking-wide">
        © 2025 DeliCreativa — Hecho con 💗 por Shantal
      </div>

    </footer>
  );
}
