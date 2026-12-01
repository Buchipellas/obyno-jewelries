
import React from "react";
import { Link } from "react-router-dom";
import {
  // Instagram,
  // Facebook,
  Music2,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ArrowUp,
} from "lucide-react";

const WHATSAPP_NUMBER = "2348000000000";

const Footer = () => {
  // WhatsApp message
  const whatsappMessage = encodeURIComponent(
    "Hello OBYNO JEWELRIES, I would like to make an enquiry."
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  // Scroll smoothly to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-black text-white">

      {/* TOP DECORATIVE LINE */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* BRAND INFORMATION */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-3xl font-bold tracking-[3px]">
                OBYNO
                <span className="text-amber-500">.</span>
              </h2>

              <p className="mt-1 text-xs tracking-[5px] text-amber-500">
                JEWELRIES
              </p>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
              Discover timeless elegance with OBYNO JEWELRIES.
              We bring you beautiful, carefully selected jewellery
              pieces designed to make every moment special.
            </p>

            SOCIAL MEDIA
            <div className="mt-7 flex items-center gap-4">

              {/* <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-gray-300 transition hover:border-amber-500 hover:bg-amber-500 hover:text-black"
              >
                <Facebook size={18} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-gray-300 transition hover:border-amber-500 hover:bg-amber-500 hover:text-black"
              >
                <Instagram size={18} />
              </a> */}

              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-gray-300 transition hover:border-amber-500 hover:bg-amber-500 hover:text-black"
              >
                <Music2 size={18} />
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-7 text-lg font-semibold tracking-wide">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">

              <li>
                <Link
                  to="/"
                  className="transition hover:translate-x-1 hover:text-amber-500"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/collections"
                  className="transition hover:translate-x-1 hover:text-amber-500"
                >
                  Collections
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="transition hover:translate-x-1 hover:text-amber-500"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="transition hover:translate-x-1 hover:text-amber-500"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="transition hover:translate-x-1 hover:text-amber-500"
                >
                  Shopping Cart
                </Link>
              </li>

            </ul>
          </div>

          {/* OUR COLLECTIONS */}
          <div>
            <h3 className="mb-7 text-lg font-semibold tracking-wide">
              Our Collections
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">

              {[
                "Necklaces",
                "Rings",
                "Bracelets",
                "Earrings",
                "Wristwatches",
                "Anklets",
                "Jewellery Sets",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/collections"
                    className="transition hover:translate-x-1 hover:text-amber-500"
                  >
                    {item}
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* CONTACT INFORMATION */}
          <div>
            <h3 className="mb-7 text-lg font-semibold tracking-wide">
              Contact Us
            </h3>

            <div className="space-y-6">

              {/* LOCATION */}
              <div className="flex items-start gap-4">
                <MapPin
                  size={20}
                  className="mt-1 shrink-0 text-amber-500"
                />

                <p className="text-sm leading-6 text-gray-400">
                  Nigeria
                </p>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4">
                <Phone
                  size={20}
                  className="mt-1 shrink-0 text-amber-500"
                />

                <a
                  href="tel:+2348108847287"
                  className="text-sm text-gray-400 transition hover:text-amber-500"
                >
                  +234 8108847287
                </a>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4">
                <Mail
                  size={20}
                  className="mt-1 shrink-0 text-amber-500"
                />

                <a
                  href="mailto:onyebuchigodstime.u@gmail.com"
                  className="break-all text-sm text-gray-400 transition hover:text-amber-500"
                >
                  onyebuchigodstime.u@gmail.com
                </a>
              </div>

              {/* WHATSAPP */}
              <div className="flex items-start gap-4">
                <MessageCircle
                  size={20}
                  className="mt-1 shrink-0 text-amber-500"
                />

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-gray-400 transition hover:text-amber-500"
                >
                  Chat with us on WhatsApp
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* NEWSLETTER / CTA */}
        <div className="mt-16 border-y border-white/10 py-10 text-center">

          <h3 className="text-2xl font-semibold">
            Elegance Is Always In Style
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
            Find the perfect jewellery pieces to complement your
            style and make every occasion unforgettable.
          </p>

          <Link
            to="/collections"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-3 text-sm font-semibold text-black transition hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/20"
          >
            Explore Collections
          </Link>

        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-gray-500">
            Copyright © {currentYear} OBYNO JEWELRIES.
            All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Designed with{" "}
            <span className="text-amber-500">♥</span>{" "}
            for elegance.
          </p>

        </div>

      </div>

      {/* FLOATING WHATSAPP BUTTON - BOTTOM LEFT */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us"
        className="fixed bottom-6 left-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:bg-green-600"
      >
        <MessageCircle size={27} />
      </a>

      {/* FLOATING SCROLL TO TOP BUTTON - BOTTOM RIGHT */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        title="Back to top"
        className="fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-black shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-black"
      >
        <ArrowUp size={26} strokeWidth={2.5} />
      </button>

    </footer>
  );
};

export default Footer;
