import { useState } from "react";
import herodish from "../assets/hero-dish.jpg"

export default function Hero() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section
      id="top"
      className="grain relative min-h-[100svh] overflow-hidden border-b border-paper-dim/15 bg-ink"
    >
      {/* soft vignette so the center (where the dish sits) reads brighter */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 68% 55%, rgba(226,166,59,0.10) 0%, transparent 55%), radial-gradient(ellipse at 10% 90%, rgba(0,0,0,0.6) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-40 md:grid-cols-2 md:items-center md:pt-44 md:pb-24">
        {/* Text column */}
        <div className="text-left">
          <span className="stamp inline-block rounded-full border border-gold/50 px-4 py-1.5 text-[11px] text-gold">
            Today's special · Butter Chicken
          </span>

          <h1 className="font-display mt-5 text-5xl uppercase leading-[1.05] tracking-tight text-paper md:text-6xl">
            Every cuisine.
            <br />
            One table.
          </h1>

          <p className="mt-5 max-w-md text-paper-dim">
            Superia Resto brings six kitchens under one roof — Italian,
            Indian, Chinese, Continental, Mexican and Thai, cooked the way
            each cuisine actually calls for.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="rounded-full bg-gold px-7 py-3 text-sm font-medium text-ink transition-transform hover:scale-105"
            >
              View the menu
            </a>
            <a
              href="#contact"
              className="rounded-full border border-paper-dim/40 px-7 py-3 text-sm text-paper transition-colors hover:border-gold hover:text-gold"
            >
              Book a table
            </a>
          </div>

          <div className="mt-10 hidden items-center gap-2 md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <p className="stamp text-[11px] text-paper-dim">
              Ahmedabad, Gujarat
            </p>
            <a href="#contact" className="stamp text-[11px] text-gold underline underline-offset-2">
              Get directions
            </a>
          </div>
        </div>

        {/* Photo column */}
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div
            className="absolute inset-0 rounded-full"
            style={{ boxShadow: "0 30px 80px -20px rgba(0,0,0,0.7)" }}
          >
            {imgOk ? (
              <img
                src={herodish}
                alt="Signature dish at Superia Resto"
                onError={() => setImgOk(false)}
                className="h-full w-full rounded-full border border-paper-dim/15 object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-paper-dim/30 bg-ink-2 text-center">
                <p className="stamp px-8 text-xs text-paper-dim">
                  Add a photo at
                  <br />
                  src/assets/hero-dish.jpg
                </p>
              </div>
            )}
          </div>

          {/* floating price tag, like a pinned label on the dish */}
          <div className="pin-tag absolute -bottom-4 left-2 rounded-xl px-4 py-3 text-left shadow-lg md:-left-8">
            <p className="stamp text-[10px] text-gold">Chef's pick</p>
            <p className="mt-0.5 text-sm text-paper">Butter Chicken</p>
            <p className="font-mono text-xs text-paper-dim">₹410</p>
          </div>
        </div>
      </div>
    </section>
  );
}