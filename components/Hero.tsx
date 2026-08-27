"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const slides = [
  {
    image:
       "https://images.pexels.com/photos/18628263/pexels-photo-18628263.jpeg?auto=compress&cs=tinysrgb&w=2400",
    alt: "Bride and groom embracing at an outdoor wedding in Surat",
  },
  {
    image:
      "https://images.pexels.com/photos/20465888/pexels-photo-20465888.jpeg?auto=compress&cs=tinysrgb&w=2400",
    alt: "Bride during a haldi ceremony in Amritsar",
  },
  {
    image:
      "https://images.pexels.com/photos/32878576/pexels-photo-32878576.jpeg?auto=compress&cs=tinysrgb&w=2400",
    alt: "Pre-wedding shoot in Kochi, Kerala",
  },
  {
    image:
      "https://images.pexels.com/photos/28589007/pexels-photo-28589007.jpeg?auto=compress&cs=tinysrgb&w=2400",
    alt: "Traditional Indian wedding dance celebration",
  },
  {
    image:
      "https://images.pexels.com/photos/35635696/pexels-photo-35635696.jpeg?auto=compress&cs=tinysrgb&w=2400",
    alt: "Traditional Indian wedding couple in Surat",
  },
];

const SLIDE_DURATION = 4000;

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300;1,9..144,450&family=Manrope:wght@400;500;600&display=swap');
        .font-editorial { font-family: 'Fraunces', serif; }
        .font-label { font-family: 'Manrope', sans-serif; }
      `}</style>

      {/* CROSSFADING BACKGROUND */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={index}
            src={slides[index].image}
            alt={slides[index].alt}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.5, ease: "easeInOut" },
              scale: { duration: SLIDE_DURATION / 1000 + 1.5, ease: "linear" },
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/20" />
      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute left-6 top-8 z-20 flex gap-2 lg:left-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className="h-[3px] overflow-hidden rounded-full bg-white/25"
            style={{ width: i === index ? "32px" : "14px" }}
          >
            {i === index && (
              <motion.div
                key={index}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
                className="h-full bg-[#D9A441]"
              />
            )}
          </button>
        ))}
      </div>

      <div className="relative z-10 flex min-h-screen items-end px-6 pb-16 lg:px-10 lg:pb-20">
        <div className="mx-auto w-full max-w-[1600px] font-label">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-white/60"
          >
            <span className="h-[5px] w-[5px] rounded-full bg-[#D9A441]" />
            Wedding Photography · Films · Stories
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-6xl font-editorial text-[4rem] font-light leading-[0.88] tracking-[-0.04em] sm:text-7xl md:text-8xl lg:text-[9.5rem]"
          >
            Your story,
            <br />
            <span className="italic">beautifully lived.</span>
          </motion.h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-md text-sm leading-7 text-white/60">
              Honest photographs. Cinematic films. Real emotions.
              Created for couples who want to remember more than
              just what their wedding looked like.
            </p>

            <a
              href="#stories"
              className="group flex w-fit items-center gap-3 border-b border-white/40 pb-2 text-xs uppercase tracking-[0.2em]"
            >
              Explore the stories
              <ArrowUpRight
                size={15}
                className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 z-10 hidden items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-white/40 md:flex">
        <ArrowDown size={13} />
        Scroll
      </div>
    </section>
  );
}