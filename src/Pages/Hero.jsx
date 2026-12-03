
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Gem,
  Sparkles,
  Heart,
  ShieldCheck,
  Truck,
  Play,
} from "lucide-react";

const gold = "#D6B36A";

// PRODUCT CATEGORIES
const categories = [
  {
    name: "Necklaces",
    subtitle: "Elegant pieces for every neckline.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Rings",
    subtitle: "Beautiful details that make a statement.",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Bracelets",
    subtitle: "A beautiful touch to your everyday style.",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Earrings",
    subtitle: "Stand out with effortless elegance.",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Wristwatches",
    subtitle: "Timeless style for every occasion.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Anklets",
    subtitle: "The perfect finishing touch.",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Jewellery Sets",
    subtitle: "Complete your look with matching pieces.",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=90",
  },
];

// CUSTOMER BENEFITS
const features = [
  {
    icon: <Gem size={27} />,
    title: "Beautiful Designs",
    text: "Discover carefully selected jewellery that complements your personal style.",
  },
  {
    icon: <ShieldCheck size={27} />,
    title: "Secure Shopping",
    text: "Enjoy a straightforward shopping experience with convenient ordering.",
  },
  {
    icon: <Truck size={27} />,
    title: "Reliable Delivery",
    text: "Get your favourite pieces delivered conveniently to your location.",
  },
  {
    icon: <Heart size={27} />,
    title: "Meaningful Gifts",
    text: "Find thoughtful jewellery gifts for birthdays and special occasions.",
  },
];

// ANIMATION SETTINGS
const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const Hero = () => {
  return (
    <main className="overflow-hidden bg-[#08090B] text-white">

      {/* ANNOUNCEMENT BAR */}
      <div className="border-b border-white/10 bg-[#111214] px-4 py-3 text-center">
        <p className="text-[10px] font-medium tracking-[1.5px] text-[#D6B36A] sm:text-xs">
          Welcome to OBYNO JEWELRIES — Elegance in Every Detail
        </p>
      </div>

      {/* MAIN VIDEO HERO */}
      <section className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-[#08090B] px-5 py-24 sm:min-h-[720px] sm:px-8 lg:min-h-[790px]">

        {/* VIDEO BACKGROUND */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/Images/obyno-video-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/Videos/jewelry-hero.mp4" type="video/mp4" />
          Your browser does not support the video element.
        </video>

        {/* DARK VIDEO OVERLAY */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-[#08090B]" />

        {/* GOLD LIGHT EFFECTS */}
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D6B36A]/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#D6B36A]/10 blur-[120px]" />

        {/* HERO CONTENT */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto w-full max-w-4xl text-center"
        >
          <motion.div
            variants={reveal}
            className="mx-auto inline-flex items-center gap-3 border border-[#D6B36A]/50 bg-black/30 px-5 py-3 backdrop-blur-sm"
          >
            <Sparkles size={16} style={{ color: gold }} />

            <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#F0D79F]">
              The Beauty of Timeless Style
            </span>
          </motion.div>

          <motion.h1
            variants={reveal}
            className="mt-8 font-serif text-5xl font-medium leading-[1.12] sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Beauty in Every Detail.

            <span className="mt-3 block italic text-[#D6B36A]">
              Elegance in Every Moment.
            </span>
          </motion.h1>

          <motion.p
            variants={reveal}
            className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-200 sm:text-base md:text-lg"
          >
            Discover beautiful jewellery and accessories designed
            to complement your style. Find pieces you will love
            wearing and sharing on every occasion.
          </motion.p>

          {/* HERO BUTTONS */}
          <motion.div
            variants={reveal}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/collections"
              className="group inline-flex w-full items-center justify-center gap-3 bg-[#D6B36A] px-8 py-4 text-xs font-bold uppercase tracking-[1.5px] text-black transition duration-300 hover:bg-white sm:w-auto"
            >
              Shop Our Collection

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-2"
              />
            </Link>

            <Link
              to="/about"
              className="inline-flex w-full items-center justify-center gap-3 border border-white/60 bg-black/20 px-8 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-white backdrop-blur-sm transition hover:border-[#D6B36A] hover:text-[#D6B36A] sm:w-auto"
            >
              Discover Our Story

              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          {/* HERO BRAND SIGNATURE */}
          <motion.div
            variants={reveal}
            className="mt-16 flex flex-wrap items-center justify-center gap-7 sm:gap-12"
          >
            <div>
              <p className="font-serif text-2xl text-[#D6B36A] sm:text-3xl">
                OBYNO
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-gray-300">
                Signature Style
              </p>
            </div>

            <div className="h-10 w-px bg-white/30" />

            <div>
              <p className="font-serif text-2xl sm:text-3xl">
                Timeless
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-gray-300">
                Beautifully Designed
              </p>
            </div>

            <div className="h-10 w-px bg-white/30" />

            <div>
              <p className="font-serif text-2xl sm:text-3xl">
                Elegant
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-gray-300">
                Made for You
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* SCROLL INDICATOR */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-gray-300 md:flex"
        >
          <span className="text-[9px] uppercase tracking-[3px]">
            Scroll to explore
          </span>
          <div className="h-9 w-px bg-[#D6B36A]" />
        </motion.div>
      </section>

      {/* BRAND MARQUEE */}
      <section className="overflow-hidden border-y border-[#D6B36A]/20 bg-[#111214] py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max items-center gap-12 whitespace-nowrap"
        >
          {[...Array(4)].map((_, index) => (
            <React.Fragment key={index}>
              <span className="font-serif text-xl italic text-[#D6B36A] sm:text-2xl">
                OBYNO JEWELRIES
              </span>

              <Gem size={18} className="text-[#D6B36A]" />

              <span className="text-[10px] uppercase tracking-[4px] text-gray-300 sm:text-xs">
                Elegance in Every Detail
              </span>

              <Sparkles size={18} className="text-[#D6B36A]" />
            </React.Fragment>
          ))}
        </motion.div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="bg-[#0D0E10] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">

          {/* CENTERED SECTION INTRODUCTION */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto mb-14 flex max-w-3xl flex-col items-center text-center sm:mb-16"
          >
            <motion.span
              variants={reveal}
              className="text-[10px] font-semibold uppercase tracking-[4px] text-[#D6B36A] sm:text-xs"
            >
              Explore Our World
            </motion.span>

            <motion.h2
              variants={reveal}
              className="mt-5 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl"
            >
              Find Your Perfect

              <span className="block italic text-[#D6B36A]">
                Signature Piece
              </span>
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-6 max-w-xl text-sm leading-8 text-gray-400 sm:text-base"
            >
              From everyday favourites to special occasion accessories,
              explore our collections and discover pieces that express
              your unique personality.
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-7 h-px w-20 bg-[#D6B36A]"
            />
          </motion.div>

          {/* CATEGORY CARDS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 4) * 0.08,
                }}
                whileHover={{ y: -7 }}
                className={`group overflow-hidden bg-[#171819] ${
                  index === 0 || index === 5
                    ? "lg:col-span-2"
                    : "lg:col-span-1"
                }`}
              >
                <Link
                  to="/collections"
                  aria-label={`Explore ${item.name}`}
                  className="block"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                        index === 0 || index === 5
                          ? "h-[350px] sm:h-[400px]"
                          : "h-[350px] sm:h-[400px]"
                      }`}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                      <p className="mb-2 text-[9px] font-medium uppercase tracking-[3px] text-[#D6B36A]">
                        Collection 0{index + 1}
                      </p>

                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <h3 className="font-serif text-2xl sm:text-3xl">
                            {item.name}
                          </h3>

                          <p className="mt-2 max-w-xs text-xs leading-6 text-gray-300">
                            {item.subtitle}
                          </p>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6B36A] text-[#D6B36A] transition group-hover:bg-[#D6B36A] group-hover:text-black">
                          <ArrowUpRight size={19} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* VIEW ALL COLLECTIONS */}
          <div className="mt-12 text-center sm:mt-14">
            <Link
              to="/collections"
              className="inline-flex items-center justify-center gap-3 border border-[#D6B36A] px-8 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-[#D6B36A] transition hover:bg-[#D6B36A] hover:text-black"
            >
              View All Collections
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-[#151515] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* STORY IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=90"
              alt="Elegant jewellery from OBYNO"
              loading="lazy"
              className="h-[400px] w-full object-cover sm:h-[540px]"
            />

            <div className="absolute -bottom-5 right-3 border border-[#D6B36A]/40 bg-[#08090B] p-5 sm:right-6 sm:p-7">
              <Gem size={28} className="text-[#D6B36A]" />

              <p className="mt-3 font-serif text-xl">
                OBYNO
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[2px] text-gray-400">
                Beyond Ordinary
              </p>
            </div>
          </motion.div>

          {/* STORY CONTENT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left"
          >
            <motion.span
              variants={reveal}
              className="text-[10px] font-semibold uppercase tracking-[4px] text-[#D6B36A] sm:text-xs"
            >
              Get to Know Us
            </motion.span>

            <motion.h2
              variants={reveal}
              className="mt-5 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl"
            >
              More Than Just

              <span className="block italic text-[#D6B36A]">
                Jewellery.
              </span>
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-7 text-sm leading-8 text-gray-300 sm:text-base"
            >
              At OBYNO JEWELRIES, we believe the right accessory
              can make an outfit feel complete and help you express
              your individuality.
            </motion.p>

            <motion.p
              variants={reveal}
              className="mt-5 text-sm leading-8 text-gray-400 sm:text-base"
            >
              Our collections bring together beautiful jewellery
              and accessories for everyday styling, memorable
              celebrations, and thoughtful gifting.
            </motion.p>

            <motion.div variants={reveal}>
              <Link
                to="/about"
                className="mt-9 inline-flex items-center justify-center gap-3 bg-[#D6B36A] px-8 py-4 text-xs font-bold uppercase tracking-[1.5px] text-black transition hover:bg-white"
              >
                Learn About OBYNO
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* WHY SHOP WITH OBYNO */}
      <section className="bg-[#0A0B0D] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <motion.span
              variants={reveal}
              className="text-[10px] font-semibold uppercase tracking-[4px] text-[#D6B36A] sm:text-xs"
            >
              The OBYNO Experience
            </motion.span>

            <motion.h2
              variants={reveal}
              className="mt-5 font-serif text-4xl leading-tight sm:text-5xl"
            >
              Why Shop With

              <span className="block italic text-[#D6B36A]">
                OBYNO?
              </span>
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-5 text-sm leading-8 text-gray-400 sm:text-base"
            >
              We want every step of your shopping experience
              to be simple, enjoyable, and convenient.
            </motion.p>
          </motion.div>

          {/* BENEFIT CARDS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
                className="border border-white/10 bg-[#131416] px-7 py-9 text-center transition duration-300 hover:border-[#D6B36A]/50"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D6B36A]/40 text-[#D6B36A]">
                  {feature.icon}
                </div>

                <h3 className="mt-6 font-serif text-xl">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CAMPAIGN BANNER */}
      <section className="relative flex min-h-[500px] items-center justify-center overflow-hidden bg-black px-5 py-24 text-center sm:px-8">

        <img
          src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1800&q=90"
          alt="OBYNO jewellery collection"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-black/65" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 mx-auto max-w-3xl"
        >
          <motion.div variants={reveal}>
            <Sparkles
              size={34}
              className="mx-auto text-[#D6B36A]"
            />
          </motion.div>

          <motion.p
            variants={reveal}
            className="mt-7 text-[10px] font-semibold uppercase tracking-[4px] text-[#D6B36A] sm:text-xs"
          >
            Discover Something Beautiful
          </motion.p>

          <motion.h2
            variants={reveal}
            className="mt-6 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl"
          >
            Make Every Moment

            <span className="block italic text-[#D6B36A]">
              A Little More Special.
            </span>
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mx-auto mt-6 max-w-xl text-sm leading-8 text-gray-300 sm:text-base"
          >
            Celebrate your personal style with beautiful pieces
            from OBYNO JEWELRIES. Your next favourite accessory
            is waiting for you.
          </motion.p>

          <motion.div variants={reveal}>
            <Link
              to="/collections"
              className="mt-9 inline-flex items-center justify-center gap-3 bg-[#D6B36A] px-9 py-4 text-xs font-bold uppercase tracking-[1.5px] text-black transition hover:bg-white"
            >
              Shop Now
              <ShoppingBag size={17} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-[#111214] px-5 py-20 text-center sm:px-8 sm:py-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >
          <motion.div variants={reveal}>
            <Gem
              size={36}
              className="mx-auto text-[#D6B36A]"
            />
          </motion.div>

          <motion.p
            variants={reveal}
            className="mt-6 text-[10px] font-semibold uppercase tracking-[4px] text-[#D6B36A] sm:text-xs"
          >
            Your Style. Your Choice.
          </motion.p>

          <motion.h2
            variants={reveal}
            className="mt-5 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl"
          >
            Find Something

            <span className="block italic text-[#D6B36A]">
              You Will Love.
            </span>
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mx-auto mt-6 max-w-lg text-sm leading-8 text-gray-400 sm:text-base"
          >
            Take a look through our collections and find
            beautiful accessories that feel right for you.
          </motion.p>

          <motion.div variants={reveal}>
            <Link
              to="/collections"
              className="mt-9 inline-flex items-center justify-center gap-3 bg-[#D6B36A] px-9 py-4 text-xs font-bold uppercase tracking-[1.5px] text-black transition hover:bg-white"
            >
              Explore Our Products
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

    </main>
  );
};

export default Hero;
