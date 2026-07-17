// function Offers() {
//   return (
//     <section
//       id="offers"
//       className="bg-orange-500 text-white py-20 text-center"
//     >
//       <h2 className="text-5xl font-bold">
//         Buy 1 Get 1 Free 🍕
//       </h2>

//       <p className="mt-4 text-xl">
//         Available This Weekend Only
//       </p>
//     </section>
//   );
// }

// export default Offers;
import useReveal from "../hooks/useReveal";

const OFFERS = [
  {
    tag: "Weekends",
    title: "Global Thali",
    desc: "A tasting plate from all six kitchens, one price.",
    detail: "20% off",
  },
  {
    tag: "4–7 PM",
    title: "Happy Hours",
    desc: "Half-price starters across every cuisine on the menu.",
    detail: "50% off",
  },
  {
    tag: "Groups of 4+",
    title: "Family Combo",
    desc: "Mix any three mains, two sides, free dessert to share.",
    detail: "Free dessert",
  },
];

export default function Offers() {
  const [ref, visible] = useReveal();

  return (
    <section id="offers" className="px-6 py-20">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl ${visible ? "is-visible" : ""}`}
      >
        <div className="text-left">
          <span className="stamp text-xs text-gold">Offers</span>
          <h2 className="font-display mt-3 text-4xl text-paper md:text-5xl">
            Good deals, every day
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {OFFERS.map((o) => (
            <div
              key={o.title}
              className="relative rounded-2xl border border-gold/30 bg-ink-2 p-7 text-left"
            >
              <span className="stamp inline-block rounded-full border border-paper-dim/30 px-3 py-1 text-[10px] text-paper-dim">
                {o.tag}
              </span>
              <h3 className="font-display mt-4 text-2xl text-paper">
                {o.title}
              </h3>
              <p className="mt-2 text-sm text-paper-dim">{o.desc}</p>

              <div className="mt-6 border-t border-dashed border-paper-dim/25 pt-4">
                <span className="font-mono text-lg text-gold">
                  {o.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ticket-divider mx-auto mt-20 max-w-6xl" />
    </section>
  );
}