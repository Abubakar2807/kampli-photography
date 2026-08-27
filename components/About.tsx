"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#ddd8ce] px-6 py-28 text-black lg:px-10 lg:py-40"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300;1,9..144,450&family=Manrope:wght@400;500;600&display=swap');
        .font-editorial { font-family: 'Fraunces', serif; }
        .font-label { font-family: 'Manrope', sans-serif; }
      `}</style>

      <div className="mx-auto grid max-w-[1500px] gap-16 font-label lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] overflow-hidden"
        >
          <img
            src="https://images.pexels.com/photos/17057198/pexels-photo-17057198.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Photographer's viewfinder framing the bride and groom"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-black/40">
            <span className="h-[5px] w-[5px] rounded-full bg-[#7C8A54]" />
            Behind the camera
          </p>

          <h2 className="font-editorial text-5xl font-light leading-[0.95] tracking-tight md:text-7xl">
            A camera is
            <br />
            only the
            <br />
            <span className="italic text-black/50">beginning.</span>
          </h2>

          <p className="mt-10 max-w-xl text-lg leading-9 text-black/65">
            We're a photography and filmmaking studio based in
            Kampli, Ballari, creating honest visual stories for
            couples and families.
          </p>

          <p className="mt-7 max-w-xl text-sm leading-8 text-black/50">
            We believe the best photographs don't happen when
            everyone is looking at the camera. They happen when
            you're laughing with your friends, holding your father's
            hand, or looking at the person you just married.
          </p>

          <p className="mt-7 max-w-xl text-sm leading-8 text-black/50">
            Our approach is simple — observe, anticipate and preserve
            the moments you'll want to remember years from now.
          </p>

          <a
            href="#contact"
            className="group mt-10 inline-flex items-center gap-3 border-b border-black/30 pb-3 text-xs uppercase tracking-[0.2em]"
          >
            Work with us
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}