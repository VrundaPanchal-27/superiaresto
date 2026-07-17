// function Hours() {
//   return (
//     <section className="py-20 text-center">

//       <h2 className="text-4xl font-bold mb-6">
//         Opening Hours
//       </h2>

//       <p>Monday - Sunday</p>

//       <p className="font-semibold">
//         10:00 AM - 11:00 PM
//       </p>

//     </section>
//   );
// }

// export default Hours;

import useReveal from "../hooks/useReveal";

const HOURS = [
  { day: "Monday – Thursday", time: "12:00 PM – 11:00 PM" },
  { day: "Friday – Saturday", time: "12:00 PM – 12:30 AM" },
  { day: "Sunday", time: "11:00 AM – 11:00 PM" },
];

export default function Hours() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const [ref, visible] = useReveal();

  return (
    <section id="hours" className="px-6 py-20">
      <div
        ref={ref}
        className={`reveal mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center ${
          visible ? "is-visible" : ""
        }`}
      >
        <div className="text-left">
          <span className="stamp text-xs text-gold">Timings</span>
          <h2 className="font-display mt-3 text-4xl text-paper md:text-5xl">
            Open most of the day,
            <br /> every day
          </h2>
          <p className="mt-4 text-paper-dim">
            Kitchens rotate closing prep station by station, so the last
            order is always taken with a full menu — not a shortened one.
          </p>
        </div>

        <div className="rounded-2xl border border-paper-dim/15 bg-ink-2 p-8 text-left">
          {HOURS.map((h) => {
            const isToday = h.day.includes(today);
            return (
              <div
                key={h.day}
                className={`flex items-center justify-between border-b border-paper-dim/10 py-4 last:border-none ${
                  isToday ? "text-gold" : "text-paper-dim"
                }`}
              >
                <span className="font-medium">
                  {h.day}
                  {isToday && (
                    <span className="stamp ml-2 text-[10px]">today</span>
                  )}
                </span>
                <span className="font-mono text-sm">{h.time}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="ticket-divider mx-auto mt-20 max-w-6xl" />
    </section>
  );
}