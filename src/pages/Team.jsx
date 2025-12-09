export default function Team() {
  return (
    <section className="py-24 px-6 bg-pink-50 dark:bg-[#0f172a] transition">
      <div className="max-w-6xl mx-auto text-center">

        {/* TÍTULO */}
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
          Nuestro Equipo 💕
        </h2>

        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg mb-16">
          DeliCreativa está formado por mujeres emprendedoras que ponen amor,
          creatividad y dedicación en cada detalle que preparan.
        </p>

        {/* TARJETAS */}
        <div className="grid gap-10 md:grid-cols-3">

          {[
            {
              img: "/img/abuela.jpg",
              name: "Felicita",
              desc: "Experta en recetas tradicionales, con manos llenas de amor y muchos años de experiencia.",
            },
            {
              img: "/img/mama.jpg",
              name: "Daisy",
              desc: "El corazón de DeliCreativa, encargada de la organización y preparación de cada detalle.",
            },
            {
              img: "/img/yo.jpeg",
              name: "Shantal",
              desc: "La mente creativa detrás de los diseños, redes sociales y detalles personalizados.",
            },
          ].map((person, i) => (
            <div
              key={i}
              className="group bg-white dark:bg-[#020617] p-10 rounded-3xl shadow-xl 
                         hover:-translate-y-2 hover:shadow-pink-500/20 transition duration-500"
            >
              {/* Imagen con efecto */}
              <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-pink-200 dark:border-pink-500">
                <img
                  src={person.img}
                  alt={person.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-pink-400/20 opacity-0 group-hover:opacity-100 transition duration-500" />
              </div>

              {/* Texto */}
              <h3 className="mt-8 text-2xl font-bold text-primary">
                {person.name}
              </h3>

              <p className="mt-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {person.desc}
              </p>
            </div>
          ))}
        </div>

        {/* FOTO GRUPAL */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-primary mb-12">
            Equipo DeliCreativa 💗
          </h3>

          <div className="group max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl 
                          hover:shadow-pink-500/20 transition duration-500">
            <img
              src="/img/equipo.jpg"
              alt="Equipo completo DeliCreativa"
              className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-pink-400/10 opacity-0 group-hover:opacity-100 transition duration-500" />
          </div>
        </div>

      </div>
    </section>
  );
}
