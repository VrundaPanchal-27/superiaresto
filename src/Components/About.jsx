// function About() {
//   return (
//     <section
//       id="about"
//       className="py-20 px-6 bg-gray-100"
//     >
//       <div className="max-w-5xl mx-auto text-center">

//         <h2 className="text-4xl font-bold mb-6">
//           About Restaurant
//         </h2>

//         <p className="text-gray-600">
//           We serve delicious meals prepared with fresh ingredients.
//           Our chefs focus on quality, taste and customer satisfaction.
//         </p>

//       </div>
//     </section>
//   );
// }

// export default About;

import useReveal from "../hooks/useReveal";

const STATS = [
  { value: "6", label: "Kitchens" },
  { value: "120+", label: "Dishes" },
  { value: "12", label: "Years serving" },
  { value: "4.7", label: "Guest rating" },
];

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="px-6 py-20">
      <div
        ref={ref}
        className={`reveal mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center ${
          visible ? "is-visible" : ""
        }`}
      >
        <div className="text-left">
          <span className="stamp text-xs text-gold">Our story</span>
          <h2 className="font-display mt-3 text-4xl text-paper md:text-5xl">
            One kitchen wasn't enough
          </h2>
          <p className="mt-5 text-paper-dim">
            Superia Resto started as a single Italian counter in 2013. Guests
            kept asking for "just one more thing from home" — until we
            stopped saying no. Today six head chefs, each trained in their
            home cuisine, run their own station under one roof, so a table of
            four never has to agree on just one country.
          </p>
          <p className="mt-4 text-paper-dim">
            No fusion, no compromise — every dish is cooked the way its
            cuisine actually calls for.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-paper-dim/15 bg-ink-2 px-6 py-6 text-left"
              >
                <p className="font-display text-3xl text-gold">{s.value}</p>
                <p className="stamp mt-2 text-xs text-paper-dim">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Drop a real kitchen/dining photo at src/assets/about.jpg */}
        <div className="relative h-80 overflow-hidden rounded-2xl border border-paper-dim/15 md:h-[26rem]">
          <img
            src="/src/assets/about.jpg"
            alt="Chefs preparing dishes across Superia Resto's kitchens"
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling.style.display = "flex";
            }}
          />
          <div className="absolute inset-0 hidden items-center justify-center bg-ink-2 text-center">
            <p className="stamp px-6 text-xs text-paper-dim">
              Add a photo at
              <br />
              src/assets/about.jpg
            </p>
          </div>
        </div>
      </div>

      <div className="ticket-divider mx-auto mt-20 max-w-6xl" />
    </section>
  );
}