"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";

const films = [
  {
    title: "The Beginning of Forever",
    type: "Wedding Film",
    tint: "#B5453F",
    image:
      "https://images.pexels.com/photos/19733687/pexels-photo-19733687.jpeg?auto=compress&cs=tinysrgb&w=1800",
  },
  {
    title: "Two People, One Story",
    type: "Pre-Wedding Film",
    tint: "#B87A6B",
    image:
      "https://images.pexels.com/photos/35586107/pexels-photo-35586107.jpeg?auto=compress&cs=tinysrgb&w=1800",
  },
];

export default function Films() {
  return (
    <section id="films" className="bg-[#151515] px-6 py-28 lg:px-10 lg:py-40">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300;1,9..144,450&family=Manrope:wght@400;500;600&display=swap');
        .font-editorial { font-family: 'Fraunces', serif; }
        .font-label { font-family: 'Manrope', sans-serif; }
      `}</style>

      <div className="mx-auto max-w-[1500px] font-label text-white">
        <div className="mb-20">
          <p className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-white/35">
            <span className="h-[5px] w-[5px] rounded-full bg-[#D9A441]" />
            Wedding films
          </p>

          <h2 className="max-w-4xl font-editorial text-5xl font-light md:text-7xl lg:text-8xl">
            Some stories
            <br />
            <span className="italic text-white/45">need movement.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {films.map((film, index) => (
            <motion.a
              href="#contact"
              key={film.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group block"
            >
              <div className="relative aspect-video overflow-hidden bg-neutral-900">
                <img
                  src={film.image}
                  alt={film.title}
                  className="h-full w-full object-cover opacity-70 transition duration-1000 group-hover:scale-105 group-hover:opacity-50"
                />

                <div className="absolute inset-0 bg-black/25" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-black">
                    <Play size={20} fill="currentColor" />
                  </div>
                </div>

                <div className="absolute bottom-6 left-6">
                  <p
                    className="mb-2 flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-white/50"
                  >
                    <span
                      className="h-[5px] w-[5px] rounded-full"
                      style={{ backgroundColor: film.tint }}
                    />
                    {film.type}
                  </p>

                  <h3 className="font-editorial text-3xl italic">
                    {film.title}
                  </h3>
                </div>

                <ArrowUpRight
                  className="absolute right-6 top-6 text-white/60"
                  size={20}
                />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#"
            className="flex items-center gap-3 border-b border-white/30 pb-3 text-xs uppercase tracking-[0.2em]"
          >
            Visit our YouTube channel
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}