
import React, { useState } from "react";
import { useCart } from "../Context/CartContext";

import {
  ShoppingBag,
  Search,
  SlidersHorizontal,
  Check,
  Sparkles,
} from "lucide-react";

// =====================================
// PRODUCT DATA
// =====================================

const products = [
  {
    id: 1,
    name: "Golden Elegance Necklace",
    category: "Necklaces",
    price: 45000,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800",
    description:
      "A beautiful gold-tone necklace designed to add elegance and sophistication to your everyday look.",
    tag: "BEST SELLER",
  },
  {
    id: 2,
    name: "Classic Diamond Ring",
    category: "Rings",
    price: 65000,
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800",
    description:
      "A timeless ring with a brilliant stone finish, perfect for special occasions and unforgettable moments.",
    tag: "POPULAR",
  },
  {
    id: 3,
    name: "Luxury Gold Bracelet",
    category: "Bracelets",
    price: 35000,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800",
    description:
      "A stylish bracelet that brings a refined touch to both casual and formal outfits.",
    tag: "NEW ARRIVAL",
  },
  {
    id: 4,
    name: "Pearl Drop Earrings",
    category: "Earrings",
    price: 28000,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800",
    description:
      "Elegant drop earrings with a graceful finish, made to complement your beauty and style.",
    tag: "TRENDING",
  },
  {
    id: 5,
    name: "Royal Gold Wristwatch",
    category: "Wristwatches",
    price: 85000,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
    description:
      "A sophisticated wristwatch with a luxurious appearance, perfect for business and special events.",
    tag: "PREMIUM",
  },
  {
    id: 6,
    name: "Golden Charm Anklet",
    category: "Anklets",
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
    description:
      "A delicate anklet that adds a beautiful finishing touch to your personal style.",
    tag: "NEW",
  },
  {
    id: 7,
    name: "Luxury Jewellery Set",
    category: "Jewellery Sets",
    price: 95000,
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800",
    description:
      "A coordinated jewellery set designed to give you a complete and elegant appearance for celebrations.",
    tag: "EXCLUSIVE",
  },
  {
    id: 8,
    name: "Minimalist Silver Necklace",
    category: "Necklaces",
    price: 32000,
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
    description:
      "A simple and modern necklace for customers who appreciate understated luxury.",
    tag: "POPULAR",
  },
  {
    id: 9,
    name: "Elegant Couple Rings",
    category: "Rings",
    price: 55000,
    image:
      "https://images.unsplash.com/photo-1598560917807-1bae44bd2be8?w=800",
    description:
      "Matching-inspired rings suitable for anniversaries, gifts, and meaningful occasions.",
    tag: "SPECIAL",
  },
  {
    id: 10,
    name: "Classic Beaded Bracelet",
    category: "Bracelets",
    price: 22000,
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800",
    description:
      "A fashionable bracelet that pairs beautifully with your favourite accessories.",
    tag: "NEW ARRIVAL",
  },
  {
    id: 11,
    name: "Crystal Stud Earrings",
    category: "Earrings",
    price: 24000,
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800",
    description:
      "Beautiful crystal-inspired studs that bring a subtle sparkle to your appearance.",
    tag: "POPULAR",
  },
  {
    id: 12,
    name: "Premium Fashion Watch",
    category: "Wristwatches",
    price: 72000,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",
    description:
      "A refined fashion watch designed for customers who value timeless style.",
    tag: "PREMIUM",
  },
];

// =====================================
// PRODUCT CATEGORIES
// =====================================

const categories = [
  "All",
  "Necklaces",
  "Rings",
  "Bracelets",
  "Earrings",
  "Wristwatches",
  "Anklets",
  "Jewellery Sets",
];

// =====================================
// FORMAT PRICE IN NAIRA
// =====================================

const formatPrice = (price) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);

// =====================================
// COLLECTIONS COMPONENT
// =====================================

const Collections = () => {
  const { addToCart } = useCart();

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedProduct, setAddedProduct] = useState(null);

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      product.category
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // ADD PRODUCT TO CART
  const handleAddToCart = (product) => {
    if (typeof addToCart !== "function") {
      console.error("addToCart function is missing from CartContext");
      return;
    }

    addToCart(product);
    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* =====================================
          VIDEO HERO SECTION
      ===================================== */}

      <section className="relative flex min-h-[550px] items-center justify-center overflow-hidden bg-black px-5 text-center md:min-h-[680px]">

        {/* BACKGROUND VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/Images/jewellery-hero.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="/Videos/collection-hero.mp4"
            type="video/mp4"
          />

          Your browser does not support the video element.
        </video>

        {/* DARK VIDEO OVERLAY */}
        <div className="absolute inset-0 bg-black/65" />

        {/* BOTTOM GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#080808]" />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto max-w-4xl py-24">

          <p className="mb-6 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.4em] text-[#D4AF37] sm:text-sm">
            <Sparkles size={18} />
            OBYNO JEWELRIES
          </p>

          <h1 className="text-4xl font-light uppercase leading-tight tracking-[0.12em] sm:text-5xl md:text-7xl">

            Discover The Art Of

            <span className="mt-3 block font-semibold text-[#D4AF37]">
              Timeless Elegance
            </span>

          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-200 sm:text-base">
            Discover beautiful necklaces, rings, bracelets,
            wristwatches and exclusive jewellery pieces
            designed to make every moment special.
          </p>

          <a
            href="#products"
            className="mt-10 inline-flex items-center gap-3 border border-[#D4AF37] bg-[#D4AF37] px-9 py-4 text-xs font-bold tracking-[0.2em] text-black transition duration-300 hover:bg-transparent hover:text-[#D4AF37]"
          >
            EXPLORE COLLECTION
            <ShoppingBag size={17} />
          </a>

        </div>
      </section>

      {/* =====================================
          COLLECTION INTRODUCTION
      ===================================== */}

      <section className="px-5 py-16 text-center md:py-20">

        <p className="text-xs font-semibold tracking-[0.35em] text-[#D4AF37]">
          DISCOVER YOUR STYLE
        </p>

        <h2 className="mt-4 text-2xl font-light uppercase tracking-widest sm:text-3xl md:text-4xl">
          Jewellery That Defines You
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-400">
          From everyday essentials to statement pieces,
          explore accessories that express your personality
          and elevate your appearance.
        </p>

        <div className="mx-auto mt-8 h-[2px] w-20 bg-[#D4AF37]" />

      </section>

      {/* =====================================
          PRODUCT SECTION
      ===================================== */}

      <section
        id="products"
        className="px-4 pb-24 sm:px-6 lg:px-10"
      >

        {/* SEARCH SECTION */}
        <div className="mx-auto mb-10 flex max-w-[1450px] flex-col justify-between gap-5 md:flex-row md:items-center">

          <div className="flex items-center gap-2 text-sm text-gray-400">
            <SlidersHorizontal
              size={18}
              className="text-[#D4AF37]"
            />

            <span>Explore our products</span>
          </div>

          {/* SEARCH INPUT */}
          <div className="relative w-full md:max-w-sm">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jewellery..."
              className="w-full border border-white/15 bg-[#111] py-3 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#D4AF37]"
            />

          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className="mx-auto mb-12 flex max-w-[1450px] gap-3 overflow-x-auto pb-4">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 border px-5 py-3 text-xs font-semibold tracking-wider transition duration-300 ${
                activeCategory === category
                  ? "border-[#D4AF37] bg-[#D4AF37] text-black"
                  : "border-white/15 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"
              }`}
            >
              {category.toUpperCase()}
            </button>
          ))}

        </div>

        {/* PRODUCT COUNT */}
        <div className="mx-auto mb-8 flex max-w-[1450px] items-center justify-between border-b border-white/10 pb-5">

          <h3 className="text-base font-semibold tracking-wide sm:text-lg">
            {activeCategory === "All"
              ? "ALL PRODUCTS"
              : activeCategory.toUpperCase()}
          </h3>

          <p className="text-xs text-gray-500">
            {filteredProducts.length} products
          </p>

        </div>

        {/* =====================================
            CENTERED PRODUCT GRID
        ===================================== */}

        {filteredProducts.length > 0 ? (

          <div className="mx-auto grid w-full max-w-[1450px] grid-cols-1 justify-items-center gap-x-8 gap-y-12 px-2 sm:grid-cols-2 sm:px-4 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16 xl:grid-cols-4 xl:px-8">

            {filteredProducts.map((product) => (

              <article
                key={product.id}
                className="group w-full max-w-[330px] overflow-hidden border border-white/10 bg-[#101010] shadow-lg transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:shadow-[#D4AF37]/10"
              >

                {/* PRODUCT IMAGE */}
                <div className="relative h-[320px] overflow-hidden bg-[#171717]">

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* PRODUCT TAG */}
                  <span className="absolute left-4 top-4 bg-[#D4AF37] px-3 py-2 text-[9px] font-bold tracking-widest text-black">
                    {product.tag}
                  </span>

                  {/* PRODUCT CATEGORY */}
                  <span className="absolute bottom-4 right-4 bg-black/80 px-3 py-2 text-[10px] uppercase tracking-widest text-[#D4AF37]">
                    {product.category}
                  </span>

                </div>

                {/* PRODUCT DETAILS */}
                <div className="p-5">

                  <h4 className="text-lg font-semibold text-white transition group-hover:text-[#D4AF37]">
                    {product.name}
                  </h4>

                  <p className="mt-3 min-h-[60px] text-sm leading-6 text-gray-400">
                    {product.description}
                  </p>

                  {/* PRICE AND CART BUTTON */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">

                    <p className="text-lg font-bold text-[#D4AF37]">
                      {formatPrice(product.price)}
                    </p>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center justify-center gap-2 bg-[#D4AF37] px-4 py-3 text-[10px] font-bold tracking-wider text-black transition duration-300 hover:bg-white"
                    >

                      {addedProduct === product.id ? (
                        <>
                          <Check size={15} />
                          ADDED
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={15} />
                          ADD TO CART
                        </>
                      )}

                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

        ) : (

          /* NO PRODUCTS FOUND */
          <div className="py-20 text-center">

            <ShoppingBag
              size={40}
              className="mx-auto text-[#D4AF37]"
            />

            <h3 className="mt-5 text-xl font-semibold">
              No products found
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Try another search or select a different category.
            </p>

            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-6 border border-[#D4AF37] px-6 py-3 text-xs font-bold tracking-widest text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
            >
              VIEW ALL PRODUCTS
            </button>

          </div>

        )}

      </section>

      {/* =====================================
          BOTTOM BANNER
      ===================================== */}

      <section className="border-t border-white/10 bg-[#101010] px-5 py-20 text-center">

        <p className="text-xs font-semibold tracking-[0.35em] text-[#D4AF37]">
          THE OBYNO EXPERIENCE
        </p>

        <h2 className="mt-5 text-2xl font-light uppercase tracking-widest sm:text-3xl md:text-4xl">
          Elegance Is Always In Style
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-gray-400">
          Make every occasion memorable with jewellery
          that celebrates your individuality.
        </p>

        <a
          href="#products"
          className="mt-8 inline-flex items-center gap-3 border border-[#D4AF37] px-8 py-4 text-xs font-bold tracking-widest text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
        >
          SHOP NOW
          <ShoppingBag size={16} />
        </a>

      </section>

    </main>
  );
};

export default Collections;
