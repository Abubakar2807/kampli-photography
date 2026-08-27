"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    couple: "Priya & Karthik",
    location: "Ballari, Karnataka",
    review:
      "Looking through our photographs felt like reliving the wedding. They captured things we didn't even realise happened.",
  },
  {
    couple: "Sneha & Rahul",
    location: "Hospet, Karnataka",
    review:
      "From the first conversation to the final album, everything felt personal. We never once felt like we were being forced into poses.",
  },
  {
    couple: "Ananya & Vikram",
    location: "Bengaluru, Karnataka",
    review:
      "Our wedding film is something we'll watch for the rest of our lives. Every little emotion was there.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f2efe9] px-6 py-28 text-black lg:px-10 lg:py-40">
      <div className="mx-auto max-w-[1400px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-black/35">
            Kind words
          </p>

          <h2 className="text-5xl font-light leading-tight md:text-7xl">
            Loved by the
            <br />

            <span className="font-editorial italic text-black/45">
              people in the frames.
            </span>
          </h2>
        </motion.div>

        {/* REVIEWS */}
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((item, index) => (
            <motion.article
              key={item.couple}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="border border-black/10 bg-[#ebe7df] p-8 md:p-10"
            >
              {/* STARS */}
              <div className="mb-8 flex gap-1">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={12}
                    fill="currentColor"
                    strokeWidth={1}
                  />
                ))}
              </div>

              {/* REVIEW */}
              <p className="font-editorial text-2xl leading-9">
                “{item.review}”
              </p>

              {/* PERSON */}
              <div className="mt-10 border-t border-black/10 pt-6">
                <p className="text-sm">
                  {item.couple}
                </p>

                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-black/35">
                  {item.location}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* BOTTOM */}
        <div className="mt-16 text-center">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/30">
            Real people · Real stories · Real moments
          </p>
        </div>

      </div>
    </section>
  );
}