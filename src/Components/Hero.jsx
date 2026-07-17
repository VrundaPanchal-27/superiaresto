// import { useEffect, useState } from "react";

// const CUISINES = [
//   "Italian",
//   "Indian",
//   "Chinese",
//   "Continental",
//   "Mexican",
//   "Thai",
// ];

// export default function Hero() {
//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const id = setInterval(
//       () => setActive((v) => (v + 1) % CUISINES.length),
//       1600
//     );
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <section
//       id="top"
//       className="relative overflow-hidden border-b border-paper-dim/15 px-6 pb-20 pt-16 md:pt-24"
//     >
//       {/* ambient texture */}
//       <div
//         aria-hidden
//         className="pointer-events-none absolute inset-0 opacity-[0.07]"
//         style={{
//           backgroundImage:
//             "radial-gradient(circle at 20% 20%, var(--color-gold) 0, transparent 40%), radial-gradient(circle at 80% 60%, var(--color-rust) 0, transparent 45%)",
//         }}
//       />

//       <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
//         <span className="stamp mb-6 rounded-full border border-gold/50 px-4 py-1.5 text-xs text-gold">
//           Now serving, table 01–24
//         </span>

//         <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-paper md:text-7xl">
//           One table.
//           <br />
//           Every cuisine
//           <span className="text-gold"> on earth.</span>
//         </h1>

//         <p className="mt-6 max-w-xl text-balance text-paper-dim">
//           Superia Resto brings six kitchens under one roof — order a Roman
//           pasta, a Punjabi curry, and a Sichuan stir-fry at the same table,
//           the same night.
//         </p>

//         {/* Rotating stamp strip: the signature element */}
//         <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
//           {CUISINES.map((c, i) => (
//             <span
//               key={c}
//               className={`stamp rounded-full border px-4 py-1.5 text-xs transition-all duration-500 ${
//                 i === active
//                   ? "scale-110 border-gold bg-gold text-ink"
//                   : "border-paper-dim/30 text-paper-dim"
//               }`}
//             >
//               {c}
//             </span>
//           ))}
//         </div>

//         <div className="mt-10 flex flex-wrap justify-center gap-4">
//           <a
//             href="#menu"
//             className="rounded-full bg-gold px-7 py-3 text-sm font-medium text-ink transition-transform hover:scale-105"
//           >
//             View the menu
//           </a>
//           <a
//             href="#contact"
//             className="rounded-full border border-paper-dim/40 px-7 py-3 text-sm text-paper transition-colors hover:border-gold hover:text-gold"
//           >
//             Book a table
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }


// import { useEffect, useState } from "react";

// const CUISINES = [
//   "Italian",
//   "Indian",
//   "Chinese",
//   "Continental",
//   "Mexican",
//   "Thai",
// ];

// export default function Hero() {
//   const [active, setActive] = useState(0);
//   const [imgOk, setImgOk] = useState(true);

//   useEffect(() => {
//     const id = setInterval(
//       () => setActive((v) => (v + 1) % CUISINES.length),
//       2200
//     );
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <section
//       id="top"
//       className="relative flex min-h-[100svh] items-end overflow-hidden border-b border-paper-dim/15"
//     >
//       {/* Background photo — drop a file at src/assets/hero.jpg */}
//       {imgOk ? (
//         <img
//           src="/src/assets/hero.jpg"
//           alt="A spread of dishes at Superia Resto"
//           onError={() => setImgOk(false)}
//           className="absolute inset-0 h-full w-full object-cover"
//         />
//       ) : (
//         <div
//           aria-hidden
//           className="absolute inset-0"
//           style={{
//             background:
//               "radial-gradient(circle at 20% 20%, var(--color-gold) 0, transparent 40%), radial-gradient(circle at 80% 60%, var(--color-rust) 0, transparent 45%), var(--color-ink)",
//             opacity: 0.5,
//           }}
//         />
//       )}

//       {/* Legibility overlay */}
//       <div
//         aria-hidden
//         className="absolute inset-0"
//         style={{
//           background:
//             "linear-gradient(to top, rgba(23,19,15,0.95) 0%, rgba(23,19,15,0.55) 45%, rgba(23,19,15,0.25) 75%, rgba(23,19,15,0.55) 100%)",
//         }}
//       />

//       {/* Side dot indicators, like the reference's slide dots */}
//       <div className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 md:flex">
//         {CUISINES.map((c, i) => (
//           <span
//             key={c}
//             aria-label={c}
//             className={`h-2 w-2 rounded-full border border-paper-dim/60 transition-all duration-300 ${
//               i === active ? "scale-125 bg-gold border-gold" : "bg-transparent"
//             }`}
//           />
//         ))}
//       </div>

//       <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-32 text-left md:pb-28">
//         <p
//           className="font-display text-3xl italic text-gold md:text-4xl"
//           style={{ fontStyle: "italic" }}
//         >
//           Welcome to
//         </p>
//         <h1 className="font-display -mt-1 text-6xl tracking-tight text-paper md:text-8xl">
//           SUPERIA
//         </h1>

//         <div className="mt-5 flex items-center gap-3">
//           <span className="h-px w-10 bg-paper-dim/50" />
//           <p className="stamp text-xs text-paper-dim md:text-sm">
//             Six kitchens, one table —
//             <span className="text-gold"> {CUISINES[active]}</span> tonight
//           </p>
//         </div>

//         <div className="mt-10 flex flex-wrap gap-4">
//           <a
//             href="#menu"
//             className="rounded-full bg-gold px-7 py-3 text-sm font-medium text-ink transition-transform hover:scale-105"
//           >
//             View the menu
//           </a>
//           <a
//             href="#contact"
//             className="rounded-full border border-paper-dim/40 px-7 py-3 text-sm text-paper transition-colors hover:border-gold hover:text-gold"
//           >
//             Book a table
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState } from "react";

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
                src="/src/assets/hero-dish.jpg"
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