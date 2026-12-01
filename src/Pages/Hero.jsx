
import React from "react";
import {
  ArrowRight,
  Sparkles,
  Play,
  Gem,
  MoveDown,
  Crown,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Star,
  Watch,
  Gift,
  CircleDot,
  CheckCircle2,
} from "lucide-react";

const Hero = () => {
  const categories = [
    {
      name: "Necklaces",
      icon: <Gem size={20} />,
      link: "/collections",
    },
    {
      name: "Rings",
      icon: <CircleDot size={20} />,
      link: "/collections",
    },
    {
      name: "Bracelets",
      icon: <Heart size={20} />,
      link: "/collections",
    },
    {
      name: "Wristwatches",
      icon: <Watch size={20} />,
      link: "/collections",
    },
  ];

  const benefits = [
    {
      icon: <Gem size={25} />,
      title: "Beautiful Collections",
      description:
        "Explore necklaces, rings, bracelets, earrings and more.",
    },
    {
      icon: <Crown size={25} />,
      title: "Style & Elegance",
      description:
        "Discover jewellery styles for everyday wear and special occasions.",
    },
    {
      icon: <Gift size={25} />,
      title: "Meaningful Gifts",
      description:
        "Find beautiful pieces to celebrate life's special moments.",
    },
    {
      icon: <ShoppingBag size={25} />,
      title: "Easy Shopping",
      description:
        "Browse our collections and find pieces that match your style.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#050505] text-white">

      {/* =====================================
          MAIN HERO SECTION
      ====================================== */}

      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#050505]"
      >

        {/* BACKGROUND VIDEO */}
        <div className="absolute inset-0">

          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/Images/jewelry-poster.jpg"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source
              src="/Videos/jewelry-hero.mp4"
              type="video/mp4"
            />
          </video>

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/30" />

          {/* LEFT GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10" />

          {/* BOTTOM GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/20" />

        </div>

        {/* GOLD LIGHT EFFECTS */}
        <div className="absolute -left-40 top-1/4 h-96 w-96 animate-pulse rounded-full bg-[#D4AF37]/10 blur-[120px]" />

        <div className="absolute bottom-10 right-0 h-80 w-80 animate-pulse rounded-full bg-[#D4AF37]/10 blur-[120px]" />

        {/* FLOATING SPARKLES */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          <Sparkles
            size={25}
            className="absolute left-[12%] top-[20%] animate-float text-[#D4AF37] opacity-70"
          />

          <Sparkles
            size={18}
            className="absolute right-[18%] top-[35%] animate-float-slow text-[#E8D18A] opacity-60"
          />

          <Sparkles
            size={30}
            className="absolute bottom-[25%] right-[12%] animate-float text-[#D4AF37] opacity-50"
          />

          <Gem
            size={22}
            className="absolute left-[8%] top-[70%] animate-float-slow text-[#D4AF37] opacity-50"
          />

        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-36 md:px-12 md:pb-32">

          <div className="max-w-3xl">

            {/* TOP LABEL */}
            <div className="mb-8 flex items-center gap-4 animate-fade-up">

              <span className="h-px w-12 bg-[#D4AF37]" />

              <Sparkles
                size={17}
                className="text-[#D4AF37]"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[5px] text-[#D4AF37] md:text-xs">
                The Art Of Fine Jewellery
              </span>

            </div>

            {/* MAIN HEADING */}
            <h1 className="animate-fade-up font-serif text-5xl font-medium leading-[1.1] animation-delay-200 sm:text-6xl md:text-7xl lg:text-[90px]">

              Where Beauty

              <br />

              <span className="gold-shimmer italic text-[#D4AF37]">
                Meets Elegance.
              </span>

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 max-w-xl animate-fade-up text-sm leading-8 text-gray-300 animation-delay-400 md:text-lg">
              Welcome to OBYNO JEWELRIES, your destination for
              beautiful jewellery and timeless accessories.
              Discover stunning necklaces, elegant rings,
              stylish bracelets, earrings, wristwatches and
              jewellery sets designed to complement your
              personality and celebrate every occasion.
            </p>

            {/* BRAND PROMISE */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-gray-300">

              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#D4AF37]" />
                For Men & Women
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#D4AF37]" />
                Everyday & Special Occasions
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#D4AF37]" />
                Beautiful Gift Ideas
              </span>

            </div>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap items-center gap-5 animate-fade-up animation-delay-600">

              <a
                href="#collections"
                className="group flex items-center gap-4 bg-[#D4AF37] px-7 py-4 text-xs font-bold tracking-[2px] text-black shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 hover:bg-white md:px-9 md:text-sm"
              >
                EXPLORE COLLECTION

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </a>

              <a
                href="#about"
                className="group flex items-center gap-3 border border-white/40 px-7 py-4 text-xs font-semibold tracking-[2px] transition-all duration-500 hover:border-[#D4AF37] hover:text-[#D4AF37] md:px-9 md:text-sm"
              >
                <Play size={15} />

                DISCOVER OUR STORY
              </a>

            </div>

            {/* BRAND HIGHLIGHTS */}
            <div className="mt-16 grid grid-cols-3 gap-5 border-t border-white/20 pt-8 animate-fade-up animation-delay-600 md:gap-12">

              <div>
                <h3 className="font-serif text-xl text-[#D4AF37] md:text-3xl">
                  Luxury
                </h3>

                <p className="mt-2 text-[10px] tracking-wider text-gray-400 md:text-xs">
                  Timeless Beauty
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#D4AF37] md:text-3xl">
                  Elegance
                </h3>

                <p className="mt-2 text-[10px] tracking-wider text-gray-400 md:text-xs">
                  Refined Styles
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#D4AF37] md:text-3xl">
                  Quality
                </h3>

                <p className="mt-2 text-[10px] tracking-wider text-gray-400 md:text-xs">
                  Beautiful Details
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* SCROLL INDICATOR */}
        <a
          href="#shop-categories"
          aria-label="Scroll to jewellery categories"
          className="absolute bottom-8 right-8 hidden flex-col items-center gap-3 text-[#D4AF37] md:right-16 md:flex"
        >

          <span className="text-[9px] uppercase tracking-[3px] [writing-mode:vertical-rl]">
            Scroll To Explore
          </span>

          <MoveDown size={20} className="animate-bounce" />

        </a>

        {/* VERTICAL BRAND TEXT */}
        <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 xl:block">

          <p className="text-[10px] tracking-[8px] text-white/30 [writing-mode:vertical-rl]">
            OBYNO JEWELRIES — MADE TO SHINE
          </p>

        </div>

      </section>


      {/* =====================================
          SHOP BY CATEGORY
      ====================================== */}

      <section
        id="shop-categories"
        className="bg-[#080808] px-5 py-20 md:px-10 md:py-28"
      >

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3">

              <span className="h-px w-10 bg-[#D4AF37]" />

              <Gem size={17} className="text-[#D4AF37]" />

              <span className="text-xs uppercase tracking-[5px] text-[#D4AF37]">
                EXPLORE OUR WORLD
              </span>

              <span className="h-px w-10 bg-[#D4AF37]" />

            </div>

            <h2 className="font-serif text-4xl md:text-6xl">
              Find Your Perfect Style
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-400 md:text-base">
              From beautiful everyday accessories to elegant statement
              pieces, explore jewellery styles that bring your look together.
            </p>

          </div>

          {/* CATEGORY LINKS */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">

            {categories.map((category) => (
              <a
                key={category.name}
                href={category.link}
                className="group flex flex-col items-center justify-center border border-white/10 bg-[#111111] px-4 py-9 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:bg-[#151515]"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#D4AF37] transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
                  {category.icon}
                </div>

                <h3 className="mt-5 font-serif text-lg text-white md:text-xl">
                  {category.name}
                </h3>

                <span className="mt-4 flex items-center gap-2 text-[10px] font-semibold tracking-[2px] text-[#D4AF37]">
                  EXPLORE
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-2"
                  />
                </span>

              </a>
            ))}

          </div>

          <div className="mt-10 text-center">

            <a
              href="#collections"
              className="inline-flex items-center gap-3 border-b border-[#D4AF37] pb-2 text-xs font-semibold tracking-[3px] text-[#D4AF37] transition hover:text-white"
            >
              VIEW ALL COLLECTIONS
              <ArrowRight size={16} />
            </a>

          </div>

        </div>

      </section>


      {/* =====================================
          WHY CHOOSE OBYNO JEWELRIES
      ====================================== */}

      <section
        id="about"
        className="bg-[#101010] px-5 py-20 md:px-10 md:py-28"
      >

        <div className="mx-auto max-w-7xl">

          {/* SECTION INTRODUCTION */}
          <div className="mx-auto mb-16 max-w-3xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3">

              <span className="h-px w-10 bg-[#D4AF37]" />

              <Sparkles size={18} className="text-[#D4AF37]" />

              <span className="text-xs uppercase tracking-[5px] text-[#D4AF37]">
                THE OBYNO EXPERIENCE
              </span>

              <span className="h-px w-10 bg-[#D4AF37]" />

            </div>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              More Than Jewellery,
              <br />
              <span className="italic text-[#D4AF37]">
                It's Your Expression.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-gray-400 md:text-base">
              At OBYNO JEWELRIES, we believe accessories are more than
              finishing touches. They are a reflection of personality,
              confidence and individual style. Our collections bring
              together beautiful pieces for different tastes and occasions.
            </p>

          </div>

          {/* BENEFIT CARDS */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group border border-white/10 bg-[#080808] px-7 py-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/50"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#D4AF37]/30 text-[#D4AF37] transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
                  {benefit.icon}
                </div>

                <h3 className="mt-7 font-serif text-xl text-white">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {benefit.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          BRAND MARQUEE
      ====================================== */}

      <section className="overflow-hidden border-y border-[#D4AF37]/20 bg-[#080808] py-7">

        <div className="flex min-w-max animate-marquee items-center gap-12">

          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-12"
            >

              <span className="font-serif text-2xl tracking-[4px] text-[#D4AF37] md:text-3xl">
                OBYNO JEWELRIES
              </span>

              <Sparkles className="text-[#D4AF37]" />

              <span className="text-xs tracking-[5px] text-white/70">
                BEAUTY
              </span>

              <Gem className="text-[#D4AF37]" />

              <span className="text-xs tracking-[5px] text-white/70">
                ELEGANCE
              </span>

              <Star className="text-[#D4AF37]" />

              <span className="text-xs tracking-[5px] text-white/70">
                STYLE
              </span>

              <Crown className="text-[#D4AF37]" />

              <span className="text-xs tracking-[5px] text-white/70">
                TIMELESS DESIGN
              </span>

            </div>
          ))}

        </div>

      </section>


      {/* =====================================
          FINAL CALL TO ACTION
      ====================================== */}

      <section className="relative overflow-hidden bg-[#080808] px-6 py-24 text-center md:py-32">

        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <Gem
            size={35}
            className="mx-auto mb-7 text-[#D4AF37]"
          />

          <p className="mb-6 text-xs uppercase tracking-[5px] text-[#D4AF37]">
            DISCOVER YOUR ELEGANCE
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            Let Your Style
            <br />
            <span className="italic text-[#D4AF37]">
              Speak Beautifully.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-400 md:text-base">
            Discover jewellery that complements your style and
            makes every moment feel special. Explore the OBYNO
            JEWELRIES collection today.
          </p>

          <a
            href="#collections"
            className="group mt-9 inline-flex items-center gap-4 bg-[#D4AF37] px-9 py-5 text-xs font-bold tracking-[2px] text-black transition-all duration-500 hover:bg-white"
          >
            START SHOPPING

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-2"
            />
          </a>

        </div>

      </section>

    </main>
  );
};

export default Hero;
