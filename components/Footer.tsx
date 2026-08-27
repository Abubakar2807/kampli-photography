"use client";

const socials = ["Instagram", "YouTube", "Facebook"];

export default function Footer() {
  return (
    <footer className="bg-[#060606] px-6 pb-8 pt-20 text-white lg:px-10">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300;1,9..144,450&family=Manrope:wght@400;500;600&display=swap');
        .font-editorial { font-family: 'Fraunces', serif; }
        .font-label { font-family: 'Manrope', sans-serif; }
      `}</style>

      <div className="mx-auto max-w-[1700px] font-label">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div className="font-editorial text-5xl tracking-[0.05em]">
            ATELIER<span className="text-[#D9A441]">.</span>
          </div>

          <div className="flex flex-wrap items-center gap-7">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                className="text-[10px] uppercase tracking-[0.25em] text-white/60 transition hover:text-white"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-7 text-[10px] uppercase tracking-[0.2em] text-white/35 md:flex-row">
          <span>© 2026 Atelier Photography &amp; Films</span>
          <span>Kampli · Ballari · Karnataka</span>
        </div>
      </div>
    </footer>
  );
}