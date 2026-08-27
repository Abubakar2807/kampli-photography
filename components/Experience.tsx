"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "250+", label: "Stories documented" },
  { value: "8+", label: "Years creating" },
  { value: "4.9", label: "Client rating" },
  { value: "12", label: "Cities covered" },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#0a0a0a] px-6 py-28 text-white lg:px-10 lg:py-40"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300;1,9..144,450&family=Manrope:wght@400;500;600&display=swap');
        .font-editorial { font-family: 'Fraunces', serif; }
        .font-label { font-family: 'Manrope', sans-serif; }
      `}</style>

      <div className="mx-auto max-w-[1400px] font-label">
        {/* INTRO */}
        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-white/35">
              <span className="h-[5px] w-[5px] rounded-full bg-[#C9762C]" />
              The experience
            </p>

            <h2 className="font-editorial text-5xl font-light leading-[0.95] tracking-tight md:text-7xl">
              Calm.
              <br />
              Thoughtful.
              <br />
              <span className="italic text-white/45">Intentional.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:pt-12"
          >
            <p className="max-w-xl text-xl font-light leading-9 text-white/75">
              Your wedding day is already full enough. Our job is to
              make being photographed feel effortless.
            </p>

            <p className="mt-8 max-w-xl text-sm leading-8 text-white/40">
              We work quietly when the moment calls for it and step
              in when direction is needed. Before your wedding, we
              understand your timeline, your people and what matters
              most to you.
            </p>

            <p className="mt-6 max-w-xl text-sm leading-8 text-white/40">
              On the day itself, we look for the moments between the
              moments — the glances, laughter, tears and little
              details that make your wedding uniquely yours.
            </p>
          </motion.div>
        </div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-24 aspect-[16/7] overflow-hidden"
        >
          <img
            src="https://images.pexels.com/photos/28589007/pexels-photo-28589007.jpeg?auto=compress&cs=tinysrgb&w=2200"
            alt="Guests dancing at a traditional Indian wedding celebration"
            className="h-full w-full object-cover grayscale-[20%]"
          />
        </motion.div>

        {/* STATS */}
        <div className="mt-20 grid grid-cols-2 border-y border-white/10 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border-b border-white/10 px-5 py-10 last:border-b-0 sm:px-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <div className="font-editorial text-5xl md:text-6xl">
                {stat.value}
              </div>
              <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-white/30">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}