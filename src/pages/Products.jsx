export default function Products() {
  return (
    <section
      id="products"
      className="py-24 px-6 bg-white dark:bg-[#0f172a] transition"
    >
      <div className="max-w-7xl mx-auto">

        {/* TÍTULO */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-gray-800 dark:text-white animate-fade-up">
          Nuestros <span className="text-primary">productos</span>
        </h2>

        {/* ================= REPOSTERÍA ================= */}
        <div className="mb-24">
          <h3 className="text-3xl font-bold text-primary mb-12 text-center animate-fade-up">
            🍰 Dulces creaciones para momentos especiales
          </h3>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { src: "/img/products/reposteria/torta1.jpg", title: "Tortas personalizadas" },
              { src: "/img/products/reposteria/torta2.jpg", title: "Tortas temáticas" },
              { src: "/img/products/reposteria/cupcake1.jpg", title: "Cupcakes decorados" },
              { src: "/img/products/reposteria/cupcake2.jpg", title: "Cupcakes personalizados" },
              { src: "/img/products/reposteria/bocaditos1.jpg", title: "Bocaditos dulces" },
              { src: "/img/products/reposteria/bocaditos2.jpg", title: "Bocaditos para eventos" },
            ].map((item, i) => (
              <div
                key={i}
                className="group bg-white dark:bg-[#020617] p-4 rounded-3xl shadow-xl 
                transition-all duration-500 hover:scale-105 hover:-rotate-1 hover:shadow-pink-500/20 animate-fade-up"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>

                <p className="mt-4 text-center text-gray-700 dark:text-gray-300 font-semibold tracking-wide drop-shadow-sm group-hover:text-primary transition">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= DETALLES PERSONALIZADOS ================= */}
        <div className="mb-24">
          <h3 className="text-3xl font-bold text-primary mb-12 text-center animate-fade-up">
            🌸 Pequeños detalles, grandes emociones
          </h3>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { src: "/img/products/detalles/rosas1.png", title: "Rosas eternas" },
              { src: "/img/products/detalles/rosas2.png", title: "Rosas personalizadas" },
              { src: "/img/products/detalles/mama1.png", title: "Detalles para mamá" },
              { src: "/img/products/detalles/papa1.png", title: "Regalos para papá" },
              { src: "/img/products/detalles/ninos1.png", title: "Detalles para niños" },
              { src: "/img/products/detalles/ninos2.png", title: "Sorpresas infantiles" },
            ].map((item, i) => (
              <div
                key={i}
                className="group bg-white dark:bg-[#020617] p-4 rounded-3xl shadow-xl 
                transition-all duration-500 hover:scale-105 hover:-rotate-1 hover:shadow-pink-500/20 animate-fade-up"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>

                <p className="mt-4 text-center text-gray-700 dark:text-gray-300 font-semibold tracking-wide group-hover:text-primary transition">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= CAJITAS CREATIVAS ================= */}
        <div>
          <h3 className="text-3xl font-bold text-primary mb-12 text-center animate-fade-up">
            🎀 Personaliza cada momento de tu celebración
          </h3>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { src: "/img/products/cajitas/caja1.jpg", title: "Bolsas personalizadas" },
              { src: "/img/products/cajitas/invitaciones1.jpg", title: "Invitaciones personalizadas" },
              { src: "/img/products/cajitas/sorpresa1.jpg", title: "Cajas para cumpleaños" },
              { src: "/img/products/cajitas/botellas1.jpg", title: "Botellas personalizadas" },
              { src: "/img/products/cajitas/toper1.jpg", title: "Toppers personalizados" },
              { src: "/img/products/cajitas/gorrito1.jpg", title: "Gorritos personalizados" },
            ].map((item, i) => (
              <div
                key={i}
                className="group bg-white dark:bg-[#020617] p-4 rounded-3xl shadow-xl 
                transition-all duration-500 hover:scale-105 hover:-rotate-1 hover:shadow-pink-500/20 animate-fade-up"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>

                <p className="mt-4 text-center text-gray-700 dark:text-gray-300 font-semibold tracking-wide group-hover:text-primary transition">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
