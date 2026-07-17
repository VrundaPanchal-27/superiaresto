// const menuItems = [
//   {
//     name: "Pizza",
//     price: "₹299",
//     description: "Loaded Cheese Pizza"
//   },
//   {
//     name: "Burger",
//     price: "₹199",
//     description: "Double Patty Burger"
//   },
//   {
//     name: "Pasta",
//     price: "₹249",
//     description: "Creamy White Sauce Pasta"
//   }
// ];

// function Menu() {
//   return (
//     <section
//       id="menu"
//       className="py-20 px-6"
//     >
//       <h2 className="text-4xl font-bold text-center mb-12">
//         Our Menu
//       </h2>

//       <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

//         {menuItems.map((item, index) => (
//           <div
//             key={index}
//             className="shadow-lg rounded-xl p-6 hover:scale-105 transition"
//           >
//             <h3 className="text-2xl font-bold">
//               {item.name}
//             </h3>

//             <p className="text-gray-500 mt-2">
//               {item.description}
//             </p>

//             <p className="text-orange-500 font-bold mt-4">
//               {item.price}
//             </p>
//           </div>
//         ))}

//       </div>
//     </section>
//   );
// }

// export default Menu;

// import { useState } from "react";
// import useReveal from "../hooks/useReveal";

// const MENU = {
//   Italian: [
//     { name: "Truffle Tagliatelle", desc: "Fresh egg pasta, black truffle cream", price: "₹520" },
//     { name: "Margherita Al Fuoco", desc: "Wood-fired, San Marzano, basil", price: "₹430" },
//     { name: "Osso Buco", desc: "Braised veal shank, saffron risotto", price: "₹690" },
//   ],
//   Indian: [
//     { name: "Butter Chicken", desc: "Tandoor-charred, tomato-makhani", price: "₹410" },
//     { name: "Dal Superia", desc: "24-hour black lentils, smoked butter", price: "₹320" },
//     { name: "Rogan Josh", desc: "Kashmiri lamb, slow-braised", price: "₹480" },
//   ],
//   Chinese: [
//     { name: "Sichuan Kung Pao", desc: "Wok-charred chicken, dry chilies", price: "₹390" },
//     { name: "Chilli Garlic Noodles", desc: "Hand-pulled, charred scallion", price: "₹340" },
//     { name: "Dim Sum Basket", desc: "Prawn, chive & pork, six pieces", price: "₹420" },
//   ],
//   Continental: [
//     { name: "Herb-Crusted Salmon", desc: "Lemon butter, charred greens", price: "₹650" },
//     { name: "Classic Beef Steak", desc: "Grass-fed, peppercorn jus", price: "₹780" },
//     { name: "Wild Mushroom Risotto", desc: "Parmesan, truffle oil", price: "₹440" },
//   ],
//   Mexican: [
//     { name: "Al Pastor Tacos", desc: "Pineapple, chipotle, three pieces", price: "₹360" },
//     { name: "Loaded Nacho Platter", desc: "Refried beans, jalapeño, cheese", price: "₹350" },
//     { name: "Chicken Enchiladas", desc: "Red mole, queso fresco", price: "₹400" },
//   ],
//   Thai: [
//     { name: "Green Curry", desc: "Coconut, Thai basil, choice of protein", price: "₹410" },
//     { name: "Pad Thai", desc: "Tamarind, peanut, lime", price: "₹370" },
//     { name: "Tom Yum Soup", desc: "Prawn, lemongrass, chili", price: "₹330" },
//   ],
// };

// const CUISINES = Object.keys(MENU);

// export default function Menu() {
//   const [active, setActive] = useState(CUISINES[0]);
//   const [ref, visible] = useReveal();

//   return (
//     <section id="menu" className="px-6 py-20">
//       <div
//         ref={ref}
//         className={`reveal mx-auto max-w-6xl ${visible ? "is-visible" : ""}`}
//       >
//         <div className="text-left">
//           <span className="stamp text-xs text-gold">The menu</span>
//           <h2 className="font-display mt-3 text-4xl text-paper md:text-5xl">
//             Order the whole map
//           </h2>
//         </div>

//         <div className="mt-8 flex flex-wrap gap-2">
//           {CUISINES.map((c) => (
//             <button
//               key={c}
//               onClick={() => setActive(c)}
//               className={`stamp rounded-full border px-5 py-2 text-xs transition-colors ${
//                 active === c
//                   ? "border-gold bg-gold text-ink"
//                   : "border-paper-dim/30 text-paper-dim hover:border-gold hover:text-gold"
//               }`}
//             >
//               {c}
//             </button>
//           ))}
//         </div>

//         <div className="mt-10 grid gap-4 md:grid-cols-3">
//           {MENU[active].map((item) => (
//             <div
//               key={item.name}
//               className="flex flex-col rounded-2xl border border-paper-dim/15 bg-ink-2 p-6 text-left"
//             >
//               <div className="flex items-start justify-between gap-3">
//                 <h3 className="font-display text-xl text-paper">
//                   {item.name}
//                 </h3>
//                 <span className="font-mono shrink-0 text-gold">
//                   {item.price}
//                 </span>
//               </div>
//               <p className="mt-2 text-sm text-paper-dim">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="ticket-divider mx-auto mt-20 max-w-6xl" />
//     </section>
//   );
// }

import { useState } from "react";
import useReveal from "../hooks/useReveal";

const MENU = {
  Italian: [
    { id: "it-1", name: "Truffle Tagliatelle", desc: "Fresh egg pasta, black truffle cream", price: 520, serves: "1 portion", featured: true },
    { id: "it-2", name: "Margherita Al Fuoco", desc: "Wood-fired, San Marzano, basil", price: 430, serves: "10 inch" },
    { id: "it-3", name: "Osso Buco", desc: "Braised veal shank, saffron risotto", price: 690, serves: "1 portion" },
  ],
  Indian: [
    { id: "in-1", name: "Butter Chicken", desc: "Tandoor-charred, tomato-makhani", price: 410, serves: "1 portion", featured: true },
    { id: "in-2", name: "Dal Superia", desc: "24-hour black lentils, smoked butter", price: 320, serves: "1 bowl" },
    { id: "in-3", name: "Rogan Josh", desc: "Kashmiri lamb, slow-braised", price: 480, serves: "1 portion" },
  ],
  Chinese: [
    { id: "cn-1", name: "Sichuan Kung Pao", desc: "Wok-charred chicken, dry chilies", price: 390, serves: "1 portion", featured: true },
    { id: "cn-2", name: "Chilli Garlic Noodles", desc: "Hand-pulled, charred scallion", price: 340, serves: "1 plate" },
    { id: "cn-3", name: "Dim Sum Basket", desc: "Prawn, chive & pork", price: 420, serves: "6 pieces" },
  ],
  Continental: [
    { id: "co-1", name: "Herb-Crusted Salmon", desc: "Lemon butter, charred greens", price: 650, serves: "1 portion", featured: true },
    { id: "co-2", name: "Classic Beef Steak", desc: "Grass-fed, peppercorn jus", price: 780, serves: "1 portion" },
    { id: "co-3", name: "Wild Mushroom Risotto", desc: "Parmesan, truffle oil", price: 440, serves: "1 bowl" },
  ],
  Mexican: [
    { id: "mx-1", name: "Al Pastor Tacos", desc: "Pineapple, chipotle", price: 360, serves: "3 pieces", featured: true },
    { id: "mx-2", name: "Loaded Nacho Platter", desc: "Refried beans, jalapeño, cheese", price: 350, serves: "1 platter" },
    { id: "mx-3", name: "Chicken Enchiladas", desc: "Red mole, queso fresco", price: 400, serves: "1 portion" },
  ],
  Thai: [
    { id: "th-1", name: "Green Curry", desc: "Coconut, Thai basil, choice of protein", price: 410, serves: "1 bowl", featured: true },
    { id: "th-2", name: "Pad Thai", desc: "Tamarind, peanut, lime", price: 370, serves: "1 plate" },
    { id: "th-3", name: "Tom Yum Soup", desc: "Prawn, lemongrass, chili", price: 330, serves: "1 bowl" },
  ],
};

const CUISINES = Object.keys(MENU);

export default function Menu() {
  const [active, setActive] = useState(CUISINES[0]);
  const [added, setAdded] = useState({});
  const [ref, visible] = useReveal();

  function toggleAdd(id) {
    setAdded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="menu" className="px-6 py-20">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl ${visible ? "is-visible" : ""}`}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="text-left">
            <span className="stamp text-xs text-gold">The menu</span>
            <h2 className="font-display mt-3 text-4xl text-paper md:text-5xl">
              Customer favourites
            </h2>
          </div>

          {/* underline-style tabs */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {CUISINES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`stamp border-b-2 pb-1 text-xs transition-colors ${
                  active === c
                    ? "border-gold text-gold"
                    : "border-transparent text-paper-dim hover:text-paper"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MENU[active].map((item) => {
            const isAdded = !!added[item.id];
            return (
              <div
                key={item.id}
                className={`relative flex flex-col rounded-2xl border p-6 text-left transition-colors ${
                  item.featured
                    ? "border-gold/60 bg-gold/95 text-ink"
                    : "border-paper-dim/15 bg-ink-2"
                }`}
              >
                {item.featured && (
                  <span className="stamp absolute -top-3 left-6 rounded-full bg-ink px-3 py-1 text-[10px] text-gold">
                    Chef's pick
                  </span>
                )}

                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`font-display text-xl ${
                      item.featured ? "text-ink" : "text-paper"
                    }`}
                  >
                    {item.name}
                  </h3>
                  <button
                    onClick={() => toggleAdd(item.id)}
                    aria-label={isAdded ? "Remove from order" : "Add to order"}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm transition-colors ${
                      item.featured
                        ? isAdded
                          ? "border-ink bg-ink text-gold"
                          : "border-ink/40 text-ink"
                        : isAdded
                        ? "border-gold bg-gold text-ink"
                        : "border-paper-dim/30 text-paper-dim hover:border-gold hover:text-gold"
                    }`}
                  >
                    {isAdded ? "✓" : "+"}
                  </button>
                </div>

                <p
                  className={`mt-2 text-sm ${
                    item.featured ? "text-ink/70" : "text-paper-dim"
                  }`}
                >
                  {item.desc}
                </p>

                <div
                  className={`mt-5 flex items-center justify-between border-t pt-4 text-xs ${
                    item.featured ? "border-ink/15" : "border-paper-dim/10"
                  }`}
                >
                  <span className={item.featured ? "text-ink/60" : "text-paper-dim"}>
                    {item.serves}
                  </span>
                  <span className="font-mono text-sm">
                    ₹{item.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#offers"
            className="stamp inline-block rounded-full border border-paper-dim/30 px-6 py-2.5 text-xs text-paper-dim transition-colors hover:border-gold hover:text-gold"
          >
            View all offers
          </a>
        </div>
      </div>

      <div className="ticket-divider mx-auto mt-20 max-w-6xl" />
    </section>
  );
}