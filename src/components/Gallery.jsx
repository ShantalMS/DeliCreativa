import { useState } from "react";

export default function Gallery() {
  const posts = [
    { img: "/postre1.jpg", link: "https://www.instagram.com/p/DLC90z6xRD-/" },
    { img: "/postre2.jpg", link: "https://www.instagram.com/p/DI7CUoMRROy/" },
    { img: "/postre3.jpg", link: "https://www.facebook.com/share/p/1BY6zn9SEA/" },
    { img: "/postre4.jpg", link: "https://www.facebook.com/share/v/1C8MFBAhU4/" },
    { img: "/postre5.jpg", link: "https://www.instagram.com/p/DI4eCgwxYsS/" },
    { img: "/postre6.jpg", link: "https://www.facebook.com/share/p/1E5peidYf9/" },
  ];

  const [current, setCurrent] = useState(0);

  const next = () => current < posts.length - 3 && setCurrent(current + 1);
  const prev = () => current > 0 && setCurrent(current - 1);

  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-6 py-24 
                 bg-white dark:bg-[#0b1220] transition"
    >
      {/* TÍTULO */}
      <h2 className="text-4xl font-bold text-center mb-16 
                     text-gray-800 dark:text-white">
        🌸 Algunos de nuestros trabajos 🌸
      </h2>

      <div className="relative overflow-hidden rounded-3xl">

        {/* CARRUSEL */}
        <div
          className="flex gap-6 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 34}%)` }}
        >
          {posts.map((post, i) => (
            <a
              key={i}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-[280px] md:min-w-[350px] 
                         bg-white dark:bg-[#020617] 
                         rounded-3xl overflow-hidden 
                         shadow-xl dark:shadow-pink-500/10
                         hover:scale-105 transition"
            >
              <img
                src={post.img}
                alt="Trabajo DeliCreativa"
                className="w-full h-72 object-cover"
              />
            </a>
          ))}
        </div>

        {/* BOTONES */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 
                     bg-primary text-white px-4 py-3 rounded-full 
                     shadow-xl hover:scale-110 transition"
        >
          ‹
        </button>

        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 
                     bg-primary text-white px-4 py-3 rounded-full 
                     shadow-xl hover:scale-110 transition"
        >
          ›
        </button>

      </div>
    </section>
  );
}
