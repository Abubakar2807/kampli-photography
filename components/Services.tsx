"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Film,
  Heart,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Camera,
    title: "Wedding Photography",
    description:
      "From the quietest glance to the biggest celebration, we document your wedding as it naturally unfolds.",
  },
  {
    number: "02",
    icon: Film,
    title: "Wedding Films",
    description:
      "Cinematic wedding films built around real emotions, genuine conversations and the atmosphere of your day.",
  },
  {
    number: "03",
    icon: Heart,
    title: "Pre-Wedding Stories",
    description:
      "Relaxed couple sessions created around your personalities, your chemistry and the places that mean something to you.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Events & Celebrations",
    description:
      "Engagements, receptions, birthdays and family celebrations captured with the same attention to detail.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#f2efe9] px-6 py-28 text-black lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Header */}
        <div className="mb-20 grid gap-10 md:grid-cols-2 md:items-end">

          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-black/40">
              What we create
            </p>

            <h2 className="text-5xl font-light leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
              One studio.
              <br />

              <span className="font-editorial italic text-black/45">
                Every chapter.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-black/50 md:ml-auto">
            Photography and films for people who care about
            the memories behind the photographs as much as
            the photographs themselves.
          </p>

        </div>

        {/* Services list */}
        <div className="border-t border-black/10">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group grid gap-6 border-b border-black/10 py-10 md:grid-cols-[90px_70px_1fr_50px] md:items-start"
              >

                {/* Number */}
                <span className="text-[10px] tracking-[0.2em] text-black/30">
                  {service.number}
                </span>

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 transition duration-500 group-hover:bg-black group-hover:text-white">
                  <Icon
                    size={20}
                    strokeWidth={1.2}
                  />
                </div>

                {/* Content */}
                <div>

                  <h3 className="text-3xl font-light tracking-tight md:text-4xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-black/50">
                    {service.description}
                  </p>

                </div>

                {/* Arrow */}
                <div className="hidden justify-end md:flex">
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.2}
                    className="text-black/30 transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black"
                  />
                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col justify-between gap-6 md:flex-row md:items-center">

          <p className="text-[10px] uppercase tracking-[0.3em] text-black/30">
            Photography · Films · Memories
          </p>

          <a
            href="#contact"
            className="group flex w-fit items-center gap-3 border-b border-black/20 pb-2 text-xs uppercase tracking-[0.2em] transition hover:border-black"
          >
            Discuss your wedding

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>
    </section>
  );
}