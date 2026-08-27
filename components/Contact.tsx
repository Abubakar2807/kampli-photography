"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#f2efe9] px-6 py-28 text-black lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-[1400px]">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-6 text-[10px] uppercase tracking-[0.35em] text-black/40">
            Your story starts here
          </p>

          <h2 className="max-w-6xl text-6xl font-light leading-[0.9] tracking-tight md:text-8xl lg:text-[9rem]">
            Let's make
            <br />
            something
            <br />
            <span className="font-editorial italic">
              unforgettable.
            </span>
          </h2>
        </motion.div>

        <div className="mt-20 grid gap-12 border-t border-black/10 pt-12 md:grid-cols-2">

          {/* Contact details */}
          <div className="space-y-6">

            <a
              href="tel:+919999999999"
              className="flex items-center gap-4 text-sm text-black/60 transition hover:text-black"
            >
              <Phone size={17} strokeWidth={1.5} />
              +91 99999 99999
            </a>

            <a
              href="mailto:hello@theframehouse.in"
              className="flex items-center gap-4 text-sm text-black/60 transition hover:text-black"
            >
              <Mail size={17} strokeWidth={1.5} />
              hello@theframehouse.in
            </a>

            <a
              href="#"
              className="flex items-center gap-4 text-sm text-black/60 transition hover:text-black"
            >
              <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full border border-black/40 text-[9px]">
                IG
              </span>

              Instagram
            </a>

          </div>

          {/* Enquiry */}
          <div className="md:text-right">

            <p className="ml-auto max-w-md text-sm leading-8 text-black/50">
              Tell us a little about your wedding, your date
              and where you're celebrating. We'll take it
              from there.
            </p>

            <a
              href="mailto:hello@theframehouse.in"
              className="group mt-8 inline-flex items-center gap-3 border-b border-black/30 pb-3 text-xs uppercase tracking-[0.2em]"
            >
              Start your enquiry

              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}