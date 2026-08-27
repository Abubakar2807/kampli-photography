"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const categories = [
  { name: "All Stories", tint: "#F5F1E8" },
  { name: "Weddings", tint: "#B5453F" },
  { name: "Haldi", tint: "#D9A441" },
  { name: "Ceremonies", tint: "#C9762C" },
  { name: "Receptions", tint: "#C9A227" },
  { name: "Portraits", tint: "#CE8C74" },
  { name: "Pre-Wedding", tint: "#B87A6B" },
  { name: "Culture", tint: "#7C8A54" },
];

const gallery = [
  {
    title: "Two Hearts, One Thread",
    category: "Weddings",
    location: "Surat, Gujarat",
    note: "Vows exchanged as marigolds rained down.",
    image:
      "https://images.pexels.com/photos/19734103/pexels-photo-19734103.jpeg?auto=compress&cs=tinysrgb&w=1800",
    size: "large",
  },
  {
    title: "Turmeric & Laughter",
    category: "Haldi",
    location: "Amritsar, Punjab",
    note: "The moment the yellow paste hits skin, everyone becomes a child again.",
    image:
      "https://images.pexels.com/photos/20465888/pexels-photo-20465888.jpeg?auto=compress&cs=tinysrgb&w=1800",
    size: "large",
  },
  {
    title: "The Quiet Before",
    category: "Portraits",
    location: "Ballari, Karnataka",
    image:
      "https://images.pexels.com/photos/5376556/pexels-photo-5376556.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "tall",
  },
  {
    title: "Hands That Promise",
    category: "Ceremonies",
    location: "Hospet, Karnataka",
    image:
      "https://images.pexels.com/photos/12200847/pexels-photo-12200847.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "small",
  },
  {
    title: "Golden Hour, Kochi",
    category: "Pre-Wedding",
    location: "Kochi, Kerala",
    image:
      "https://images.pexels.com/photos/32878576/pexels-photo-32878576.jpeg?auto=compress&cs=tinysrgb&w=1600",
    size: "wide",
  },
  {
    title: "Afternoon Light",
    category: "Portraits",
    location: "Surat, Gujarat",
    image:
      "https://images.pexels.com/photos/27212066/pexels-photo-27212066.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "small",
  },
  {
    title: "Adorned",
    category: "Culture",
    location: "Hampi, Karnataka",
    image:
      "https://images.pexels.com/photos/35586107/pexels-photo-35586107.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "small",
  },
  {
    title: "The Celebration",
    category: "Receptions",
    location: "Hospet, Karnataka",
    note: "The night the dance floor never quite emptied out.",
    image:
      "https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=1600",
    size: "large",
  },
  {
    title: "Between Us",
    category: "Pre-Wedding",
    location: "Hampi, Karnataka",
    image:
      "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1800",
    size: "wide",
  },
  {
    title: "Details",
    category: "Culture",
    location: "Karnataka",
    image:
      "https://images.pexels.com/photos/1729931/pexels-photo-1729931.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "small",
  },
];

export default function Stories() {
  const [active, setActive] = useState("All Stories");

  const visible =
    active === "All Stories"
      ? gallery
      : gallery.filter((item) => item.category === active);

  const activeTint =
    categories.find((c) => c.name === active)?.tint ?? "#F5F1E8";

  return (
    <section
      id="stories"
      className="bg-[#0a0a0a] px-5 py-28 text-white lg:px-10 lg:py-40"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300;1,9..144,450&family=Manrope:wght@400;500;600&display=swap');
        .font-editorial { font-family: 'Fraunces', serif; }
        .font-label { font-family: 'Manrope', sans-serif; }
      `}</style>

      <div className="mx-auto max-w-[1600px] font-label">
        {/* HEADER */}
        <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 text-[10px] uppercase tracking-[0.4em] text-white/35"
            >
              The visual archive
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-editorial text-6xl font-light leading-[0.9] tracking-tight md:text-8xl lg:text-[8.5rem]"
            >
              Every ritual.
              <br />
              <span className="font-editorial italic text-white/40">
                Every emotion.
              </span>
            </motion.h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-white/40 lg:pb-2">
            From the first turmeric-stained palm at haldi to the last
            phera around the sacred fire — every colour, every tear,
            every unscripted laugh finds its frame here.
          </p>
        </div>

        {/* CATEGORY BAR */}
        <div className="relative mt-20 flex gap-6 overflow-x-auto border-y border-white/10 py-5 scrollbar-hide">
          {categories.map((cat) => {
            const isActive = active === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setActive(cat.name)}
                className={`group relative flex items-center gap-2 whitespace-nowrap pb-1 text-[9px] uppercase tracking-[0.25em] transition ${
                  isActive ? "text-white" : "text-white/30 hover:text-white/70"
                }`}
              >
                <span
                  className="h-[5px] w-[5px] rounded-full transition-opacity"
                  style={{
                    backgroundColor: cat.tint,
                    opacity: isActive ? 1 : 0.35,
                  }}
                />
                {cat.name}
                {isActive && (
                  <motion.span
                    layoutId="category-underline"
                    className="absolute -bottom-[21px] left-0 right-0 h-[1.5px]"
                    style={{ backgroundColor: cat.tint }}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* GALLERY */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((item, index) => {
              const sizeClass =
                item.size === "large"
                  ? "lg:col-span-2 lg:row-span-2"
                  : item.size === "wide"
                  ? "lg:col-span-2"
                  : item.size === "tall"
                  ? "lg:row-span-2"
                  : "";

              const aspectClass =
                item.size === "large"
                  ? "aspect-[4/5]"
                  : item.size === "tall"
                  ? "aspect-[3/5]"
                  : item.size === "wide"
                  ? "aspect-[16/8]"
                  : "aspect-[4/5]";

              const tint =
                categories.find((c) => c.name === item.category)?.tint ??
                "#ffffff";

              return (
                <motion.a
                  href="#contact"
                  key={item.title}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
                  className={`group relative overflow-hidden ${sizeClass}`}
                >
                  <div className={`relative h-full ${aspectClass}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-105"
                    />

                    {/* DARK GRADIENT */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-70 transition duration-500 group-hover:opacity-95" />

                    {/* CATEGORY */}
                    <div className="absolute left-5 top-5 flex items-center gap-2">
                      <span
                        className="h-[5px] w-[5px] rounded-full"
                        style={{ backgroundColor: tint }}
                      />
                      <span className="text-[8px] uppercase tracking-[0.3em] text-white/70">
                        {item.category}
                      </span>
                    </div>

                    {/* ARROW */}
                    <div
                      className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-black opacity-0 transition duration-500 group-hover:opacity-100"
                      style={{ backgroundColor: tint }}
                    >
                      <ArrowUpRight size={16} />
                    </div>

                    {/* TEXT */}
                    <div className="absolute bottom-0 left-0 w-full p-6">
                      <p className="mb-2 translate-y-3 text-[8px] uppercase tracking-[0.25em] text-white/45 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        {item.location}
                      </p>

                      <h3 className="translate-y-3 font-editorial text-2xl italic opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-3xl">
                        {item.title}
                      </h3>

                      {item.note && (
                        <p className="mt-2 max-w-[85%] translate-y-3 text-[11px] leading-5 text-white/50 opacity-0 transition duration-500 delay-75 group-hover:translate-y-0 group-hover:opacity-100">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </div>

        {/* ARCHIVE CTA */}
        <div className="mt-20 flex flex-col items-center justify-between gap-8 border-t border-white/10 pt-10 md:flex-row">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">
              The complete archive
            </p>
            <p className="mt-3 font-editorial text-2xl italic text-white/60">
              There is more to the story.
            </p>
          </div>

          <a
            href="#contact"
            className="group flex items-center gap-3 border-b pb-3 text-[10px] uppercase tracking-[0.25em] transition-colors"
            style={{ borderColor: `${activeTint}55` }}
          >
            Explore full portfolio
            <ArrowUpRight
              size={15}
              className="transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}