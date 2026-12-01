
import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Truck,
  MessageCircle,
  Sparkles,
  ShoppingCart,
} from "lucide-react";

import { useCart } from "../Context/CartContext";

const Cart = () => {
  const {
    cartItems,
    count,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const whatsappNumber = "2348000000000";

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(Number(price) || 0);
  };

  // WhatsApp order checkout
  const handleWhatsAppCheckout = () => {
    const orderDetails = cartItems
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}
Quantity: ${item.quantity}
Price: ${formatPrice(item.price)}
Item total: ${formatPrice(
  Number(item.price || 0) * item.quantity
)}`
      )
      .join("\n\n");

    const message = `
Hello OBYNO JEWELRIES!

I would like to place an order.

MY ORDER DETAILS:

${orderDetails}

--------------------------
Total Items: ${count}
Order Subtotal: ${formatPrice(subtotal)}

Please confirm availability, delivery charges and payment details.

Thank you!
`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-[#080808] text-white">

      {/* =================================
          CART HERO
      ================================= */}

      <section className="relative overflow-hidden border-b border-white/10">

        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 via-transparent to-transparent" />

        <div className="absolute -top-20 right-10 w-72 h-72 bg-[#D4AF37]/10 blur-[100px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">

          <div className="flex items-center gap-3 text-[#D4AF37] mb-6">
            <Sparkles size={18} />

            <span className="text-xs tracking-[5px] uppercase">
              OBYNO JEWELRIES
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl">
            Your Shopping
            <span className="block italic text-[#D4AF37]">
              Bag.
            </span>
          </h1>

          <p className="text-gray-400 mt-6 max-w-xl text-sm md:text-base leading-8">
            Every beautiful piece tells a story. Review your
            selected jewellery and prepare for something special.
          </p>

          <div className="flex items-center gap-3 mt-8 text-sm text-gray-400">
            <ShoppingBag size={18} className="text-[#D4AF37]" />

            {count} {count === 1 ? "Item" : "Items"} In Your Cart
          </div>

        </div>

      </section>


      {/* =================================
          MAIN CART CONTENT
      ================================= */}

      <section className="py-16 md:py-24 px-5 md:px-10">

        <div className="max-w-7xl mx-auto">

          {cartItems.length === 0 ? (

            /* EMPTY CART */

            <div className="min-h-[450px] flex flex-col items-center justify-center text-center">

              <div className="w-24 h-24 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mb-8">
                <ShoppingCart
                  size={40}
                  className="text-[#D4AF37]"
                />
              </div>

              <p className="text-[#D4AF37] text-xs tracking-[5px] uppercase mb-5">
                YOUR CART IS EMPTY
              </p>

              <h2 className="font-serif text-3xl md:text-5xl">
                Nothing Here Yet.
              </h2>

              <p className="text-gray-500 text-sm max-w-md mt-5 leading-8">
                Your next favourite jewellery piece is waiting
                for you. Explore our collection and find something
                beautiful.
              </p>

              <Link
                to="/collections"
                className="inline-flex items-center gap-3 bg-[#D4AF37] text-black px-8 py-5 mt-9 text-xs font-bold tracking-[2px] hover:bg-white transition"
              >
                EXPLORE COLLECTION
                <ArrowRight size={18} />
              </Link>

            </div>

          ) : (

            <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">

              {/* =================================
                  CART PRODUCTS
              ================================= */}

              <div className="lg:col-span-2">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">

                  <div>
                    <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase">
                      YOUR SELECTION
                    </p>

                    <h2 className="font-serif text-3xl mt-3">
                      Shopping Cart
                    </h2>
                  </div>

                  <button
                    onClick={clearCart}
                    className="flex items-center gap-2 text-gray-500 hover:text-red-400 text-xs tracking-widest transition"
                  >
                    <Trash2 size={16} />
                    CLEAR CART
                  </button>

                </div>


                {/* PRODUCT LIST */}

                <div className="space-y-6">

                  {cartItems.map((item) => (

                    <div
                      key={item.id}
                      className="group bg-[#111111] border border-white/10 p-4 md:p-6 flex flex-col sm:flex-row gap-5 hover:border-[#D4AF37]/40 transition duration-300"
                    >

                      {/* Product Image */}

                      <div className="w-full sm:w-36 h-56 sm:h-40 bg-[#1a1a1a] overflow-hidden shrink-0">

                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag
                              size={35}
                              className="text-[#D4AF37]"
                            />
                          </div>
                        )}

                      </div>


                      {/* Product Information */}

                      <div className="flex-1 flex flex-col justify-between gap-5">

                        <div className="flex justify-between gap-4">

                          <div>

                            <p className="text-[#D4AF37] text-[10px] tracking-[3px] uppercase">
                              {item.category || "JEWELLERY"}
                            </p>

                            <h3 className="font-serif text-xl md:text-2xl mt-3">
                              {item.name}
                            </h3>

                            {item.tag && (
                              <span className="inline-block text-gray-500 text-xs mt-2">
                                {item.tag}
                              </span>
                            )}

                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name} from cart`}
                            className="text-gray-500 hover:text-red-400 transition h-fit"
                          >
                            <Trash2 size={19} />
                          </button>

                        </div>


                        <div className="flex flex-wrap items-center justify-between gap-5">

                          {/* Quantity Control */}

                          <div className="flex items-center border border-white/15">

                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.quantity - 1
                                )
                              }
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                              className="p-3 text-gray-400 hover:text-[#D4AF37] disabled:opacity-30 disabled:cursor-not-allowed transition"
                            >
                              <Minus size={15} />
                            </button>

                            <span className="min-w-10 text-center text-sm">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="p-3 text-gray-400 hover:text-[#D4AF37] transition"
                            >
                              <Plus size={15} />
                            </button>

                          </div>


                          {/* Item Price */}

                          <div className="text-right">

                            <p className="text-gray-500 text-xs">
                              Item Total
                            </p>

                            <p className="text-[#D4AF37] font-semibold mt-2">
                              {formatPrice(
                                Number(item.price || 0) *
                                item.quantity
                              )}
                            </p>

                          </div>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>


                {/* CONTINUE SHOPPING */}

                <Link
                  to="/collections"
                  className="inline-flex items-center gap-3 text-gray-400 hover:text-[#D4AF37] mt-10 text-xs tracking-widest transition"
                >
                  <ArrowLeft size={17} />
                  CONTINUE SHOPPING
                </Link>

              </div>


              {/* =================================
                  ORDER SUMMARY
              ================================= */}

              <aside className="lg:col-span-1">

                <div className="bg-[#111111] border border-white/10 p-7 md:p-9 lg:sticky lg:top-28">

                  <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase">
                    ORDER SUMMARY
                  </p>

                  <h2 className="font-serif text-3xl mt-4">
                    Your Order
                  </h2>

                  <div className="border-t border-white/10 my-8" />

                  <div className="flex justify-between items-center text-sm">

                    <span className="text-gray-400">
                      Products ({count})
                    </span>

                    <span>
                      {formatPrice(subtotal)}
                    </span>

                  </div>

                  <div className="flex justify-between items-start gap-4 mt-6 text-sm">

                    <span className="text-gray-400">
                      Delivery
                    </span>

                    <span className="text-right text-gray-300 text-xs max-w-[140px]">
                      Confirmed after your delivery location is provided
                    </span>

                  </div>

                  <div className="border-t border-white/10 my-8" />

                  <div className="flex justify-between items-center gap-3">

                    <span className="font-serif text-xl">
                      Subtotal
                    </span>

                    <span className="text-[#D4AF37] text-xl font-bold">
                      {formatPrice(subtotal)}
                    </span>

                  </div>

                  <p className="text-gray-500 text-xs leading-6 mt-5">
                    Delivery charges and final order details
                    will be confirmed before payment.
                  </p>


                  {/* WHATSAPP CHECKOUT */}

                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full flex items-center justify-center gap-3 bg-[#D4AF37] text-black py-5 mt-8 font-bold text-xs tracking-[2px] hover:bg-white transition duration-300"
                  >
                    <MessageCircle size={19} />
                    ORDER ON WHATSAPP
                  </button>


                  {/* Continue */}

                  <Link
                    to="/collections"
                    className="w-full flex items-center justify-center gap-3 border border-white/20 text-white py-5 mt-4 text-xs tracking-[2px] hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                  >
                    ADD MORE ITEMS
                    <ArrowRight size={17} />
                  </Link>


                  {/* Trust Information */}

                  <div className="border-t border-white/10 mt-8 pt-7 space-y-5">

                    <div className="flex items-center gap-3 text-gray-400 text-xs">
                      <ShieldCheck
                        size={20}
                        className="text-[#D4AF37]"
                      />
                      Secure order assistance
                    </div>

                    <div className="flex items-center gap-3 text-gray-400 text-xs">
                      <Truck
                        size={20}
                        className="text-[#D4AF37]"
                      />
                      Delivery details confirmed with our team
                    </div>

                    <div className="flex items-center gap-3 text-gray-400 text-xs">
                      <MessageCircle
                        size={20}
                        className="text-[#D4AF37]"
                      />
                      Direct customer support
                    </div>

                  </div>

                </div>

              </aside>

            </div>

          )}

        </div>

      </section>


      {/* =================================
          BOTTOM BRAND SECTION
      ================================= */}

      <section className="border-t border-white/10 py-16 px-5 text-center">

        <Sparkles
          size={25}
          className="text-[#D4AF37] mx-auto mb-5"
        />

        <h2 className="font-serif text-3xl md:text-4xl">
          Luxury Is In The Details.
        </h2>

        <p className="text-gray-500 text-sm mt-4">
          OBYNO JEWELRIES — Elegance That Speaks.
        </p>

      </section>

    </main>
  );
};

export default Cart;