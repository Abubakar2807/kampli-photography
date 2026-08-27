"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Forever Begins",
    category: "Wedding",
    image:
      "https://images.pexels.com/photos/19734103/pexels-photo-19734103.jpeg?auto=compress&cs=tinysrgb&w=1600",
    size: "large",
  },
  {
    title: "Golden Moments",
    category: "Pre-Wedding",
    image:
      "https://images.pexels.com/photos/32878576/pexels-photo-32878576.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "small",
  },
  {
    title: "The Celebration",
    category: "Reception",
    image:
      "https://images.pexels.com/photos/28589007/pexels-photo-28589007.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "small",
  },
  {
    title: "In Between Moments",
    category: "Portrait",
    image:
      "https://images.pexels.com/photos/5376556/pexels-photo-5376556.jpeg?auto=compress&cs=tinysrgb&w=1600",
    size: "large",
  },
  {
    title: "Hands That Promise",
    category: "Ceremony",
    image:
      "https://images.pexels.com/photos/12200847/pexels-photo-12200847.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "small",
  },
  {
    title: "Afterglow",
    category: "Portrait",
    image:
      "https://images.pexels.com/photos/27212066/pexels-photo-27212066.jpeg?auto=compress&cs=tinysrgb&w=1200",
    size: "small",
  },
];

const tints: Record<string, string> = {
  Wedding: "#B5453F",
  "Pre-Wedding": "#B87A6B",
  Reception: "#C9A227",
  Portrait: "#CE8C74",
  Ceremony: "#C9762C",
};

export default function FeaturedWork() {
  return (
    <section
      id="work"
      className="bg-[#f4f1eb] px-6 py-24 text-black lg:px-10 lg:py-36"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300;1,9..144,450&family=Manrope:wght@400;500;600&display=swap');
        .font-editorial { font-family: 'Fraunces', serif; }
        .font-label { font-family: 'Manrope', sans-serif; }
      `}</style>

      <div className="mx-auto max-w-[1600px] font-label">
        <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-black/50"
            >
              <span className="h-[5px] w-[5px] rounded-full bg-[#B5453F]" />
              Selected work
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-editorial text-5xl font-light leading-none md:text-7xl"
            >
              Stories worth
              <br />
              <span className="italic">remembering.</span>
            </motion.h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-black/60">
            A collection of weddings, haldis and quiet portraits —
            captured with honesty, emotion and a cinematic eye.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const tint = tints[project.category] ?? "#B5453F";
            return (
              <motion.a
                href="#contact"
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className={`group relative overflow-hidden ${
                  project.size === "large" ? "md:row-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    project.size === "large" ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/40" />

                  <div
                    className="absolute right-5 top-5 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full text-black opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    style={{ backgroundColor: tint }}
                  >
                    <ArrowUpRight size={18} />
                  </div>

                  <div className="absolute bottom-0 left-0 w-full translate-y-5 p-7 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/60">
                      <span
                        className="h-[5px] w-[5px] rounded-full"
                        style={{ backgroundColor: tint }}
                      />
                      {project.category}
                    </p>

                    <h3 className="font-editorial text-3xl font-light italic text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <a
            href="#contact"
            className="group flex items-center gap-3 border-b border-black/30 pb-2 text-sm"
          >
            View full portfolio
            <ArrowUpRight
              size={16}
              className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}