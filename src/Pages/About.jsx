
import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Gem,
  ShieldCheck,
  Sparkles,
  Heart,
  Crown,
  Target,
  CheckCircle2,
  Eye,
  Award,
  Star,
  Play,
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Gem size={28} />,
      number: "01",
      title: "Elegant Designs",
      description:
        "Beautifully selected jewellery that complements your personality and brings elegance to every occasion.",
    },
    {
      icon: <ShieldCheck size={28} />,
      number: "02",
      title: "Quality & Excellence",
      description:
        "We pay attention to detail and put quality, style and customer satisfaction at the heart of our brand.",
    },
    {
      icon: <Heart size={28} />,
      number: "03",
      title: "Customer First",
      description:
        "We are committed to making every shopping experience simple, enjoyable and memorable.",
    },
    {
      icon: <Crown size={28} />,
      number: "04",
      title: "Timeless Elegance",
      description:
        "Our collections bring together classic beauty, modern trends and the confidence of personal style.",
    },
  ];

  const benefits = [
    "Beautiful jewellery collections",
    "Styles for men and women",
    "Elegant pieces for every occasion",
    "Attention to detail",
    "Customer-focused service",
    "Convenient shopping experience",
  ];

  const categories = [
    {
      name: "Necklaces",
      subtitle: "Make every detail count",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
      number: "01",
    },
    {
      name: "Rings",
      subtitle: "Details worth remembering",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
      number: "02",
    },
    {
      name: "Wristwatches",
      subtitle: "Elegance in every second",
      image:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=85",
      number: "03",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#080808] text-white">

      {/* ===================================== */}
      {/* HERO SECTION */}
      {/* ===================================== */}

      <section className="relative flex min-h-[680px] items-center justify-center overflow-hidden px-5 py-32 text-center md:min-h-[800px]">

        {/* BACKGROUND VIDEO */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/Images/about-poster.jpg"
            className="h-full w-full object-cover"
          >
            <source
              src="/Videos/jewelry-about.mp4"
              type="video/mp4"
            />
          </video>

          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#080808]" />
        </div>

        {/* GOLD LIGHT EFFECTS */}
        <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-amber-500/10 blur-[120px]" />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto max-w-5xl">

          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-amber-500/30 bg-black/30 px-6 py-3 backdrop-blur-md">
            <Sparkles size={16} className="text-amber-400" />

            <span className="text-[10px] font-medium uppercase tracking-[4px] text-amber-300">
              The World Of OBYNO
            </span>
          </div>

          <h1 className="font-serif text-5xl leading-[1.15] sm:text-6xl md:text-8xl">
            More Than Jewellery.
            <br />

            <span className="italic text-amber-400">
              A Statement Of Elegance.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-gray-300 md:text-lg">
            Discover the beauty of personal expression with
            OBYNO JEWELRIES. Explore timeless designs, refined
            details and beautiful pieces created to complement
            your individual style.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              to="/collections"
              className="group inline-flex items-center gap-4 rounded-full bg-amber-500 px-8 py-4 text-xs font-bold tracking-[2px] text-black transition duration-300 hover:bg-white"
            >
              EXPLORE COLLECTIONS

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-2"
              />
            </Link>

            <a
              href="#story"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 px-8 py-4 text-xs font-semibold tracking-[2px] transition duration-300 hover:border-amber-400 hover:text-amber-400"
            >
              <Play size={15} />
              OUR STORY
            </a>

          </div>

          {/* HERO BOTTOM DETAILS */}
          <div className="mt-20 flex flex-wrap items-center justify-center gap-8 text-[10px] uppercase tracking-[3px] text-gray-400 md:gap-14">

            <span className="flex items-center gap-2">
              <Gem size={15} className="text-amber-400" />
              Timeless Style
            </span>

            <span className="flex items-center gap-2">
              <Star size={15} className="text-amber-400" />
              Beautiful Details
            </span>

            <span className="flex items-center gap-2">
              <Crown size={15} className="text-amber-400" />
              Modern Elegance
            </span>

          </div>
        </div>

      </section>


      {/* ===================================== */}
      {/* BRAND INTRODUCTION */}
      {/* ===================================== */}

      <section
        id="story"
        className="px-5 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">

          {/* IMAGE */}
          <div className="relative mx-auto w-full max-w-xl">

            <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-amber-500/30 md:-left-6 md:-top-6" />

            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=90"
                alt="Elegant jewellery collection"
                loading="lazy"
                className="h-[430px] w-full object-cover transition duration-700 hover:scale-105 md:h-[570px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* IMAGE LABEL */}
            <div className="absolute -bottom-8 right-5 rounded-xl border border-amber-400/20 bg-[#17130a] p-6 shadow-2xl md:right-8 md:p-8">
              <Gem size={30} className="text-amber-400" />

              <h3 className="mt-3 font-serif text-3xl">
                OBYNO
              </h3>

              <p className="mt-1 text-[9px] tracking-[4px] text-amber-400">
                JEWELRIES
              </p>
            </div>

          </div>

          {/* TEXT */}
          <div className="pt-8 text-center lg:pt-0 lg:text-left">

            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[4px] text-amber-400">
              <span className="h-[1px] w-8 bg-amber-400" />
              Our Story
            </span>

            <h2 className="mt-7 font-serif text-4xl leading-tight md:text-6xl">
              Beauty In Every
              <br />
              <span className="italic text-amber-400">
                Little Detail.
              </span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-gray-400 md:text-base">
              OBYNO JEWELRIES was created with a passion for
              beautiful jewellery and the belief that the right
              accessory can transform how you look and feel.
            </p>

            <p className="mt-5 text-sm leading-8 text-gray-400 md:text-base">
              We bring together elegant necklaces, stylish rings,
              beautiful bracelets, sophisticated wristwatches,
              earrings, anklets and jewellery sets for men and women.
              Every collection is selected with personal style,
              beauty and elegance in mind.
            </p>

            <p className="mt-5 text-sm leading-8 text-gray-400 md:text-base">
              Our goal is to make beautiful jewellery accessible
              through a convenient shopping experience while helping
              our customers express their individuality with confidence.
            </p>

            <div className="mt-9 flex items-center justify-center gap-4 border-t border-white/10 pt-8 lg:justify-start">

              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/30 text-amber-400">
                <Heart size={21} />
              </div>

              <div className="text-left">
                <p className="font-serif text-xl italic text-amber-400">
                  OBYNO JEWELRIES
                </p>

                <p className="mt-1 text-[9px] uppercase tracking-[3px] text-gray-500">
                  Beauty That Speaks
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ===================================== */}
      {/* MISSION AND VISION */}
      {/* ===================================== */}

      <section className="border-y border-white/5 bg-[#101010] px-5 py-24 md:px-10 md:py-28">

        <div className="mx-auto max-w-6xl">

          <div className="mx-auto mb-16 max-w-2xl text-center">

            <span className="text-xs uppercase tracking-[4px] text-amber-400">
              What Drives Us
            </span>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Our Purpose & Direction
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Our purpose is rooted in beauty, individuality
              and creating meaningful experiences for our customers.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-2">

            {/* MISSION */}
            <div className="group rounded-2xl border border-white/10 bg-[#080808] p-9 text-center transition duration-500 hover:-translate-y-2 hover:border-amber-500/40 md:p-12">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
                <Target size={30} />
              </div>

              <h3 className="mt-8 font-serif text-3xl">
                Our Mission
              </h3>

              <p className="mx-auto mt-5 max-w-md text-sm leading-8 text-gray-400">
                To provide beautiful and stylish jewellery that
                celebrates individuality, enhances confidence
                and makes every occasion more memorable.

                We are committed to creating a shopping experience
                built around quality, elegance and customer satisfaction.
              </p>

              <div className="mx-auto mt-8 h-[2px] w-12 bg-amber-500 transition-all duration-500 group-hover:w-24" />

            </div>

            {/* VISION */}
            <div className="group rounded-2xl border border-white/10 bg-[#080808] p-9 text-center transition duration-500 hover:-translate-y-2 hover:border-amber-500/40 md:p-12">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
                <Eye size={30} />
              </div>

              <h3 className="mt-8 font-serif text-3xl">
                Our Vision
              </h3>

              <p className="mx-auto mt-5 max-w-md text-sm leading-8 text-gray-400">
                To become a recognised jewellery destination,
                known for beautiful collections, exceptional
                customer experiences and a commitment to making
                elegance part of everyday life.
              </p>

              <div className="mx-auto mt-8 h-[2px] w-12 bg-amber-500 transition-all duration-500 group-hover:w-24" />

            </div>

          </div>
        </div>
      </section>


      {/* ===================================== */}
      {/* OUR VALUES */}
      {/* ===================================== */}

      <section className="px-5 py-24 md:px-10 md:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-2xl text-center">

            <span className="text-xs uppercase tracking-[4px] text-amber-400">
              What Makes Us Different
            </span>

            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              The Values We
              <span className="italic text-amber-400">
                {" "}Stand For.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-gray-400">
              Our values define our brand and guide the experience
              we create for everyone who shops with us.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((value) => (
              <div
                key={value.number}
                className="group rounded-2xl border border-white/10 bg-[#101010] p-8 transition duration-500 hover:-translate-y-2 hover:border-amber-500/40 hover:bg-[#15120a]"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 transition duration-500 group-hover:bg-amber-500 group-hover:text-black">
                    {value.icon}
                  </div>

                  <span className="font-serif text-3xl text-white/10">
                    {value.number}
                  </span>

                </div>

                <h3 className="mt-8 font-serif text-2xl">
                  {value.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-500">
                  {value.description}
                </p>

                <div className="mt-7 h-[1px] w-10 bg-amber-500 transition-all duration-500 group-hover:w-full" />

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* ===================================== */}
      {/* COLLECTION SHOWCASE */}
      {/* ===================================== */}

      <section className="bg-[#101010] px-5 py-24 md:px-10 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <span className="text-xs uppercase tracking-[4px] text-amber-400">
              Discover Our World
            </span>

            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              Designed To
              <span className="italic text-amber-400">
                {" "}Impress.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Explore beautiful jewellery collections designed
              to complement your style and celebrate your individuality.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {categories.map((category) => (
              <Link
                to="/collections"
                key={category.name}
                className="group relative mx-auto h-[420px] w-full max-w-[450px] overflow-hidden rounded-2xl md:h-[500px]"
              >

                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute left-7 right-7 top-7 flex items-center justify-between">
                  <span className="rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] tracking-[3px] backdrop-blur-md">
                    OBYNO COLLECTION
                  </span>

                  <span className="text-sm text-amber-400">
                    {category.number}
                  </span>
                </div>

                <div className="absolute bottom-0 w-full p-8 text-center">

                  <h3 className="font-serif text-3xl md:text-4xl">
                    {category.name}
                  </h3>

                  <p className="mt-3 text-sm text-gray-300">
                    {category.subtitle}
                  </p>

                  <div className="mx-auto mt-6 inline-flex items-center gap-3 rounded-full border border-amber-400/50 px-6 py-3 text-[10px] font-semibold tracking-[2px] text-amber-400 transition duration-300 group-hover:bg-amber-500 group-hover:text-black">
                    EXPLORE COLLECTION
                    <ArrowRight size={15} />
                  </div>

                </div>
              </Link>
            ))}

          </div>

          <div className="mt-12 text-center">
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 text-sm text-gray-300 transition hover:text-amber-400"
            >
              View All Collections
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>


      {/* ===================================== */}
      {/* WHY CHOOSE OBYNO */}
      {/* ===================================== */}

      <section className="px-5 py-24 md:px-10 md:py-32">

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">

            <span className="text-xs uppercase tracking-[4px] text-amber-400">
              The OBYNO Difference
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight md:text-6xl">
              Your Style.
              <br />
              <span className="italic text-amber-400">
                Your Identity.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-400 md:text-base lg:mx-0">
              At OBYNO JEWELRIES, we believe choosing jewellery
              should be an enjoyable experience. We bring together
              style, beauty and convenience to help you discover
              pieces that reflect who you are.
            </p>

            {/* BENEFITS */}
            <div className="mx-auto mt-10 grid max-w-xl gap-5 text-left sm:grid-cols-2 lg:mx-0">

              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-amber-400"
                  />

                  <span className="text-sm text-gray-300">
                    {benefit}
                  </span>
                </div>
              ))}

            </div>

            <div className="mt-10">
              <Link
                to="/collections"
                className="group inline-flex items-center gap-4 rounded-full bg-amber-500 px-8 py-4 text-xs font-bold tracking-[2px] text-black transition hover:bg-white"
              >
                SHOP WITH OBYNO
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-2"
                />
              </Link>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative mx-auto w-full max-w-xl">

            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=90"
              alt="Elegant jewellery details"
              loading="lazy"
              className="h-[430px] w-full rounded-2xl object-cover md:h-[570px]"
            />

            <div className="absolute -bottom-7 left-1/2 w-[240px] -translate-x-1/2 rounded-2xl border border-amber-400/20 bg-[#17130a] p-7 text-center shadow-2xl md:-left-10 md:translate-x-0">

              <Award
                size={30}
                className="mx-auto text-amber-400"
              />

              <h3 className="mt-4 font-serif text-2xl">
                Made For Elegance
              </h3>

              <p className="mt-3 text-xs leading-6 text-gray-400">
                Celebrate your unique style with OBYNO JEWELRIES.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* ===================================== */}
      {/* FINAL CALL TO ACTION */}
      {/* ===================================== */}

      <section className="relative overflow-hidden px-5 py-32 text-center md:py-40">

        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=2000&q=90"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-20"
          />

          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/50 via-transparent to-[#080808]" />
        </div>

        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[120px]" />

        {/* CTA CONTENT */}
        <div className="relative z-10 mx-auto max-w-4xl">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/30 bg-amber-500/10">
            <Sparkles size={28} className="text-amber-400" />
          </div>

          <p className="mt-8 text-xs uppercase tracking-[5px] text-amber-400">
            Your Style. Your Elegance.
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight md:text-7xl">
            Let Your Beauty
            <br />
            <span className="italic text-amber-400">
              Speak For Itself.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-300 md:text-base">
            Discover jewellery that complements your personality
            and makes every moment worth remembering.
          </p>

          <Link
            to="/collections"
            className="group mt-10 inline-flex items-center gap-4 rounded-full bg-amber-500 px-10 py-5 text-xs font-bold tracking-[2px] text-black transition duration-300 hover:bg-white"
          >
            EXPLORE OBYNO COLLECTIONS

            <ArrowRight
              size={19}
              className="transition group-hover:translate-x-2"
            />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default About;
