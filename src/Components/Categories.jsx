
// import React from "react";
// import { ArrowUpRight } from "lucide-react";

// const categories = [
//   {
//     name: "Necklaces",
//     description: "Elegant pieces for every occasion",
//     image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85",
//   },
//   {
//     name: "Rings",
//     description: "Beauty in every detail",
//     image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85",
//   },
//   {
//     name: "Bracelets",
//     description: "A touch of timeless elegance",
//     image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=85",
//   },
//   {
//     name: "Earrings",
//     description: "Make every moment memorable",
//     image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85",
//   },
//   {
//     name: "Wristwatches",
//     description: "Where style meets precision",
//     image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
//   },
//   {
//     name: "Anklets",
//     description: "Subtle details, beautiful style",
//     image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85",
//   },
//   {
//     name: "Jewellery Sets",
//     description: "Complete your luxury look",
//     image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=85",
//   },
// ];

// const Categories = () => {
//   return (
//     <section
//       id="collections"
//       className="bg-[#080808] py-24 px-5 md:px-10"
//     >

//       <div className="max-w-7xl mx-auto">

//         {/* SECTION HEADING */}
//         <div className="text-center mb-16">

//           <p className="text-gold text-xs tracking-[5px] uppercase mb-5">
//             Explore Our Collections
//           </p>

//           <h2 className="font-serif text-4xl md:text-6xl">
//             Find Your Perfect
//             <span className="gold-text italic"> Style</span>
//           </h2>

//           <p className="text-gray-400 max-w-xl mx-auto mt-6 leading-7">
//             Explore our carefully selected collections of beautiful
//             jewellery and accessories for men and women.
//           </p>

//         </div>

//         {/* CATEGORY GRID */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">

//           {categories.map((category, index) => (
//             <a
//               href="#featured"
//               key={category.name}
//               className={`group relative h-[260px] md:h-[350px] overflow-hidden bg-[#151515] ${
//                 index === 0 || index === 3
//                   ? "lg:col-span-2"
//                   : ""
//               }`}
//             >

//               <img
//                 src={category.image}
//                 alt={category.name}
//                 loading="lazy"
//                 className="w-full h-full object-cover opacity-65 group-hover:opacity-85 group-hover:scale-110 transition-all duration-700"
//               />

//               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

//               <div className="absolute bottom-5 left-5 right-5">

//                 <div className="flex items-end justify-between">

//                   <div>
//                     <h3 className="font-serif text-xl md:text-3xl text-white">
//                       {category.name}
//                     </h3>

//                     <p className="text-gray-300 text-xs md:text-sm mt-2">
//                       {category.description}
//                     </p>
//                   </div>

//                   <div className="w-10 h-10 rounded-full border border-gold text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-black transition duration-300">
//                     <ArrowUpRight size={20} />
//                   </div>

//                 </div>

//               </div>

//             </a>
//           ))}

//         </div>

//       </div>

//     </section>
//   );
// };

// export default Categories;
