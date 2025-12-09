import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // ✅ Cerrar menú al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="bg-white/70 dark:bg-[#0b1220]/80 backdrop-blur sticky top-0 z-50 transition">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

        <h1 className="text-xl font-bold text-primary">DeliCreativa</h1>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-primary"
        >
          ☰
        </button>

        {/* Menú escritorio */}
        <nav className="hidden md:flex space-x-8 text-sm uppercase tracking-widest text-gray-600 dark:text-gray-300">
          <Link to="/" className="hover:text-primary">Inicio</Link>
          <Link to="/about" className="hover:text-primary">Nosotros</Link>
          <Link to="/products" className="hover:text-primary">Productos</Link>
          <Link to="/team" className="hover:text-primary">Equipo</Link>
          <Link to="/contact" className="hover:text-primary">Contacto</Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-primary text-white px-3 py-1 rounded-full text-xs"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </nav>
      </div>

      {/* ✅ Menú móvil con ref para detectar clic fuera */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="md:hidden bg-white dark:bg-[#020617] border-t border-gray-200 dark:border-gray-800"
        >
          <nav className="flex flex-col px-6 py-6 space-y-4 text-sm uppercase tracking-widest text-gray-700 dark:text-gray-300">
            <Link to="/" onClick={() => setMenuOpen(false)}>Inicio</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>Nosotros</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>Productos</Link>
            <Link to="/team" onClick={() => setMenuOpen(false)}>Equipo</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contacto</Link>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="mt-4 bg-primary text-white px-4 py-2 rounded-full w-fit"
            >
              {darkMode ? "☀️ Modo claro" : "🌙 Modo oscuro"}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
