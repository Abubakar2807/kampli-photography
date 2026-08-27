"use client";

import { motion } from "framer-motion";

export default function Intro() {
  return (
    <section className="bg-[#f2efe9] px-6 py-28 text-black lg:px-10 lg:py-40">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300;1,9..144,450&family=Manrope:wght@400;500;600&display=swap');
        .font-editorial { font-family: 'Fraunces', serif; }
        .font-label { font-family: 'Manrope', sans-serif; }
      `}</style>

      <div className="mx-auto max-w-[1500px] font-label">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex items-center gap-3"
        >
          <span className="h-[5px] w-[5px] rounded-full bg-[#A63446]" />
          <p className="text-[10px] uppercase tracking-[0.35em] text-black/40">
            A different way of remembering
          </p>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-editorial text-5xl font-light leading-[1.02] tracking-tight md:text-7xl lg:text-[6rem]"
          >
            We don't believe in
            <br />
            <span className="italic">perfect pictures.</span>
            <br />
            We believe in real ones.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <img
              src="https://images.pexels.com/photos/5376556/pexels-photo-5376556.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Close-up portrait of a young Indian bride in traditional dress"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        <div className="mt-16 flex justify-end">
          <p className="max-w-lg text-sm leading-8 text-black/55">
            The nervous smiles before the phera. The tears at vidaai.
            Your father's laugh at the sangeet. The chaos in the room
            before the haldi starts. The quiet moment when you finally
            realise you're married. These are the things worth
            remembering.
          </p>
        </div>
      </div>
    </section>
  );
}