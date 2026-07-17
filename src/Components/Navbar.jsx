// import { useEffect, useState } from "react";

// const LINKS = [
//   { href: "#about", label: "About" },
//   { href: "#menu", label: "Menu" },
//   { href: "#offers", label: "Offers" },
//   { href: "#hours", label: "Hours" },
//   { href: "#contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 12);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <header
//       className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
//         scrolled
//           ? "bg-ink/95 border-paper-dim/20 backdrop-blur"
//           : "bg-transparent border-transparent"
//       }`}
//     >
//       <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
//         <a
//           href="#top"
//           className="font-display text-2xl tracking-tight text-paper"
//         >
//           Superia <span className="text-gold">Resto</span>
//         </a>

//         <ul className="hidden gap-8 md:flex">
//           {LINKS.map((l) => (
//             <li key={l.href}>
//               <a
//                 href={l.href}
//                 className="stamp text-xs text-paper-dim transition-colors hover:text-gold"
//               >
//                 {l.label}
//               </a>
//             </li>
//           ))}
//         </ul>

//         <a
//           href="#contact"
//           className="stamp hidden rounded-full border border-gold/60 px-5 py-2 text-xs text-gold transition-colors hover:bg-gold hover:text-ink md:inline-block"
//         >
//           Reserve a table
//         </a>

//         <button
//           aria-label={open ? "Close menu" : "Open menu"}
//           onClick={() => setOpen((v) => !v)}
//           className="flex flex-col gap-1.5 md:hidden"
//         >
//           <span className="h-[2px] w-6 bg-paper" />
//           <span className="h-[2px] w-6 bg-paper" />
//           <span className="h-[2px] w-4 bg-paper" />
//         </button>
//       </nav>

//       {open && (
//         <ul className="flex flex-col gap-1 border-t border-paper-dim/20 bg-ink px-6 pb-6 md:hidden">
//           {LINKS.map((l) => (
//             <li key={l.href}>
//               <a
//                 href={l.href}
//                 onClick={() => setOpen(false)}
//                 className="stamp block py-3 text-xs text-paper-dim hover:text-gold"
//               >
//                 {l.label}
//               </a>
//             </li>
//           ))}
//           <li>
//             <a
//               href="#contact"
//               onClick={() => setOpen(false)}
//               className="stamp mt-2 inline-block rounded-full border border-gold/60 px-5 py-2 text-xs text-gold"
//             >
//               Reserve a table
//             </a>
//           </li>
//         </ul>
//       )}
//     </header>
//   );
// }


// import { useEffect, useState } from "react";

// const LINKS = [
//   { href: "#about", label: "About" },
//   { href: "#menu", label: "Menu" },
//   { href: "#offers", label: "Offers" },
//   { href: "#hours", label: "Hours" },
//   { href: "#contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 12);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <header
//       className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
//         scrolled
//           ? "bg-ink/95 border-paper-dim/20 backdrop-blur"
//           : "border-transparent bg-gradient-to-b from-ink/60 to-transparent"
//       }`}
//     >
//       <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
//         <a
//           href="#top"
//           className="stamp text-sm text-paper"
//         >
//           Superia <span className="text-gold">Resto</span>
//         </a>

//         <ul className="hidden gap-8 md:flex">
//           {LINKS.map((l) => (
//             <li key={l.href}>
//               <a
//                 href={l.href}
//                 className="stamp text-xs text-paper-dim transition-colors hover:text-gold"
//               >
//                 {l.label}
//               </a>
//             </li>
//           ))}
//         </ul>

//         <a
//           href="#contact"
//           className="stamp hidden rounded-full border border-gold/60 px-5 py-2 text-xs text-gold transition-colors hover:bg-gold hover:text-ink md:inline-block"
//         >
//           Reserve a table
//         </a>

//         <button
//           aria-label={open ? "Close menu" : "Open menu"}
//           onClick={() => setOpen((v) => !v)}
//           className="flex flex-col gap-1.5 md:hidden"
//         >
//           <span className="h-[2px] w-6 bg-paper" />
//           <span className="h-[2px] w-6 bg-paper" />
//           <span className="h-[2px] w-4 bg-paper" />
//         </button>
//       </nav>

//       {open && (
//         <ul className="flex flex-col gap-1 border-t border-paper-dim/20 bg-ink px-6 pb-6 md:hidden">
//           {LINKS.map((l) => (
//             <li key={l.href}>
//               <a
//                 href={l.href}
//                 onClick={() => setOpen(false)}
//                 className="stamp block py-3 text-xs text-paper-dim hover:text-gold"
//               >
//                 {l.label}
//               </a>
//             </li>
//           ))}
//           <li>
//             <a
//               href="#contact"
//               onClick={() => setOpen(false)}
//               className="stamp mt-2 inline-block rounded-full border border-gold/60 px-5 py-2 text-xs text-gold"
//             >
//               Reserve a table
//             </a>
//           </li>
//         </ul>
//       )}
//     </header>
//   );
// }

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#offers", label: "Offers" },
  { href: "#hours", label: "Hours" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-ink/95 border-paper-dim/20 backdrop-blur"
          : "border-transparent bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      {/* thin contact strip */}
      <div className="hidden border-b border-paper-dim/10 md:block">
        <div className="mx-auto max-w-6xl px-6 py-1.5 text-right">
          <span className="stamp text-[10px] text-paper-dim/70">
            +91 98765 43210 &nbsp;·&nbsp; Ahmedabad, Gujarat
          </span>
        </div>
      </div>

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="stamp text-sm text-paper">
          Superia <span className="text-gold">Resto</span>
        </a>

        <ul className="hidden gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="stamp text-xs text-paper-dim transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#menu"
            aria-label="View menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-paper-dim/30 text-paper transition-colors hover:border-gold hover:text-gold"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 3v18M4 3v7a2 2 0 0 0 4 0V3M18 3c-2 0-3 2-3 5s1 4 3 4v10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#contact"
            className="stamp rounded-full border border-gold/60 px-5 py-2 text-xs text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            Reserve a table
          </a>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className="h-[2px] w-6 bg-paper" />
          <span className="h-[2px] w-6 bg-paper" />
          <span className="h-[2px] w-4 bg-paper" />
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-paper-dim/20 bg-ink px-6 pb-6 md:hidden">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="stamp block py-3 text-xs text-paper-dim hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="stamp mt-2 inline-block rounded-full border border-gold/60 px-5 py-2 text-xs text-gold"
            >
              Reserve a table
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}