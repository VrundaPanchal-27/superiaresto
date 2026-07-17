// function Footer() {
//   return (
//     <footer className="bg-black text-white py-5 text-center">
//       © 2026 FoodHub. All Rights Reserved.
//     </footer>
//   );
// }

// export default Footer;

const CUISINES = ["Italian", "Indian", "Chinese", "Continental", "Mexican", "Thai"];

export default function Footer() {
  return (
    <footer className="border-t border-paper-dim/15 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 text-left md:flex-row md:justify-between">
        <div>
          <p className="font-display text-2xl text-paper">
            Superia <span className="text-gold">Resto</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-paper-dim">
            One table, every cuisine on earth. Serving Ahmedabad since 2013.
          </p>
        </div>

        <div>
          <p className="stamp text-xs text-gold">Kitchens</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-paper-dim md:flex-col">
            {CUISINES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="stamp text-xs text-gold">Visit</p>
          <p className="mt-3 text-sm text-paper-dim">
            12 Riverside Lane
            <br />
            Ahmedabad, Gujarat
            <br />
            +91 98765 43210
          </p>
        </div>
      </div>

      <div className="ticket-divider mx-auto mt-10 max-w-6xl" />

      <p className="stamp mt-8 text-center text-[10px] text-paper-dim/60">
        © {new Date().getFullYear()} Superia Resto. All rights reserved.
      </p>
    </footer>
  );
}