
import React, { useState } from "react";

import {
  Menu,
  X,
  ShoppingBag,
  Search,
  UserRound,
  Heart,
  ArrowRight,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

// IMPORT CART CONTEXT
import { useCart } from "../Context/CartContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // GET LIVE CART COUNT FROM CONTEXT
  const { count } = useCart();

  const navigate = useNavigate();

  const links = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  // CLOSE MOBILE MENU
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // HANDLE SEARCH
  const handleSearch = (e) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      navigate(
        `/collections?search=${encodeURIComponent(
          searchQuery.trim()
        )}`
      );

      setSearchOpen(false);
      setSearchQuery("");
      closeMenu();
    }
  };

  // HANDLE CART
  const handleCartClick = () => {
    closeMenu();
    navigate("/cart");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#080808]/95 backdrop-blur-xl border-b border-[#D4AF37]/20">

      {/* ANNOUNCEMENT BAR */}

      <div className="hidden md:flex bg-[#D4AF37] text-black py-2 justify-center items-center gap-2 text-[10px] font-bold tracking-[2px]">

        <span>
          DISCOVER ELEGANCE WITH OBYNO JEWELRIES
        </span>

        <ArrowRight size={13} />

        <Link to="/collections">
          SHOP OUR COLLECTION
        </Link>

      </div>


      {/* NAVIGATION */}

      <nav className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">

        {/* LOGO */}

        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3 group"
        >

          <div className="w-11 h-11 border border-[#D4AF37] rounded-full flex items-center justify-center group-hover:bg-[#D4AF37] transition duration-500">

            <span className="font-serif text-[#D4AF37] text-xl font-bold group-hover:text-black">
              OJ
            </span>

          </div>

          <div>

            <h1 className="text-lg md:text-xl font-bold tracking-[3px] text-white">
              OBYNO
            </h1>

            <p className="text-[9px] text-[#D4AF37] tracking-[4px]">
              JEWELRIES
            </p>

          </div>

        </Link>


        {/* DESKTOP LINKS */}

        <div className="hidden lg:flex items-center gap-9">

          {links.map((link) => (

            <Link
              key={link.name}
              to={link.href}
              className="relative text-sm text-gray-300 hover:text-[#D4AF37] transition duration-300 group"
            >

              {link.name}

              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-300" />

            </Link>

          ))}

        </div>


        {/* DESKTOP ACTION BUTTONS */}

        <div className="hidden lg:flex items-center gap-6">

          {/* SEARCH */}

          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle search"
            className="text-gray-300 hover:text-[#D4AF37] transition"
          >

            {searchOpen ? (
              <X size={20} />
            ) : (
              <Search size={20} />
            )}

          </button>


          {/* ACCOUNT */}

          <Link
            to="/login"
            aria-label="My account"
            className="text-gray-300 hover:text-[#D4AF37] transition"
          >
            <UserRound size={20} />
          </Link>


          {/* WISHLIST */}

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="text-gray-300 hover:text-[#D4AF37] transition"
          >
            <Heart size={20} />
          </Link>


          {/* CART WITH LIVE COUNT */}

          <button
            type="button"
            onClick={handleCartClick}
            aria-label={`Shopping cart with ${count} items`}
            className="relative text-gray-300 hover:text-[#D4AF37] transition"
          >

            <ShoppingBag size={22} />

            {count > 0 && (

              <span className="absolute -top-3 -right-3 bg-[#D4AF37] text-black text-[10px] font-bold min-w-5 h-5 px-1 rounded-full flex items-center justify-center">

                {count > 99 ? "99+" : count}

              </span>

            )}

          </button>


          {/* SHOP NOW */}

          <Link
            to="/collections"
            className="bg-[#D4AF37] text-black px-6 py-3 text-xs font-bold tracking-[2px] hover:bg-white transition duration-300"
          >
            SHOP NOW
          </Link>

        </div>


        {/* MOBILE ACTIONS */}

        <div className="flex lg:hidden items-center gap-5">

          {/* MOBILE CART */}

          <button
            type="button"
            onClick={handleCartClick}
            aria-label={`Shopping cart with ${count} items`}
            className="relative text-[#D4AF37]"
          >

            <ShoppingBag size={23} />

            {count > 0 && (

              <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-black text-[9px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">

                {count > 99 ? "99+" : count}

              </span>

            )}

          </button>


          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#D4AF37]"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >

            {menuOpen ? (
              <X size={27} />
            ) : (
              <Menu size={27} />
            )}

          </button>

        </div>

      </nav>


      {/* DESKTOP SEARCH BAR */}

      {searchOpen && (

        <div className="bg-[#111111] border-t border-white/10 px-5 py-5">

          <form
            onSubmit={handleSearch}
            className="max-w-3xl mx-auto flex items-center border border-[#D4AF37]/40 px-4"
          >

            <Search
              size={20}
              className="text-[#D4AF37]"
            />

            <input
              type="text"
              placeholder="Search necklaces, rings, bracelets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-white px-4 py-4 text-sm"
            />

            <button
              type="submit"
              className="text-[#D4AF37] text-xs font-bold tracking-widest"
            >
              SEARCH
            </button>

          </form>

        </div>

      )}


      {/* MOBILE MENU */}

      {menuOpen && (

        <div className="lg:hidden bg-[#101010] border-t border-[#D4AF37]/20 px-6 py-8">

          <div className="flex flex-col gap-7">

            {/* MOBILE NAVIGATION */}

            {links.map((link) => (

              <Link
                key={link.name}
                to={link.href}
                onClick={closeMenu}
                className="text-gray-300 hover:text-[#D4AF37] transition text-sm tracking-widest"
              >
                {link.name}
              </Link>

            ))}


            {/* MOBILE SEARCH */}

            <form
              onSubmit={handleSearch}
              className="flex items-center border border-[#D4AF37]/40 px-3"
            >

              <Search
                size={18}
                className="text-[#D4AF37]"
              />

              <input
                type="text"
                placeholder="Search jewellery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent outline-none text-white px-3 py-3 text-sm"
              />

            </form>


            {/* ACCOUNT, WISHLIST AND CART */}

            <div className="border-t border-white/10 pt-6 flex flex-col gap-6">

              <Link
                to="/login"
                onClick={closeMenu}
                className="flex items-center gap-3 text-gray-300 hover:text-[#D4AF37]"
              >
                <UserRound size={19} />
                My Account
              </Link>


              <Link
                to="/wishlist"
                onClick={closeMenu}
                className="flex items-center gap-3 text-gray-300 hover:text-[#D4AF37]"
              >
                <Heart size={19} />
                My Wishlist
              </Link>


              <button
                type="button"
                onClick={handleCartClick}
                className="flex items-center gap-3 text-gray-300 hover:text-[#D4AF37] text-left"
              >

                <ShoppingBag size={19} />

                My Shopping Cart ({count})

              </button>

            </div>


            {/* SHOP NOW */}

            <Link
              to="/collections"
              onClick={closeMenu}
              className="bg-[#D4AF37] text-black text-center py-4 font-bold tracking-[2px] text-xs hover:bg-white transition"
            >
              SHOP NOW
            </Link>

          </div>

        </div>

      )}

    </header>
  );
};

export default Navbar;
