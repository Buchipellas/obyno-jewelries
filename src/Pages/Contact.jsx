import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Headphones,
  Gem,
//   Instagram,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // BUSINESS INFORMATION
  const businessEmail = "onyebuchigodstime.u@gmail.com";
  const whatsappNumber = "2348108847287";
  const phoneNumber = "+234 810 884 7287";

  const businessAddress =
    "Main Market, Onitsha, Anambra State, Nigeria";

  const mapEmbedUrl =
    "https://www.google.com/maps?q=Main%20Market%2C%20Onitsha%2C%20Anambra%20State%2C%20Nigeria&output=embed";

  const mapDirectionsUrl =
    "https://www.google.com/maps/search/?api=1&query=Main%20Market%2C%20Onitsha%2C%20Anambra%20State%2C%20Nigeria";

  // CONTACT DETAILS
  const contactDetails = [
    {
      icon: Phone,
      title: "Call Us",
      value: phoneNumber,
      description: "Speak with our customer care team.",
      link: "tel:+2348108847287",
    },
    {
      icon: Mail,
      title: "Email Us",
      value: businessEmail,
      description: "Send us your questions and enquiries.",
      link: `mailto:${businessEmail}`,
    },
    {
      icon: MapPin,
      title: "Visit Our Store",
      value: "Onitsha, Nigeria",
      description: "We would love to welcome you.",
      link: mapDirectionsUrl,
    },
    {
      icon: Clock,
      title: "Opening Hours",
      value: "Monday - Saturday",
      description: "7:00 AM - 6:00 PM",
      link: null,
    },
  ];

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // HANDLE FORM SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault();

    const emailBody = `
Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
`;

    const mailtoLink = `mailto:${businessEmail}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(emailBody)}`;

    setStatus("Opening your email application...");

    window.location.href = mailtoLink;
  };

  return (
    <main className="overflow-hidden bg-[#080808] text-white">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="relative flex min-h-[620px] items-center justify-center overflow-hidden sm:min-h-[680px] lg:min-h-[760px]">

        {/* Jewellery Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#080808]" />

        {/* Gold Decorative Glow */}
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-[#D6B36A]/10 blur-[120px]" />

        <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-[#D6B36A]/10 blur-[120px]" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-32 text-center sm:px-8">

          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D6B36A]" />

            <Sparkles size={19} className="text-[#D6B36A]" />

            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#D6B36A]">
              OBYNO JEWELRIES
            </span>

            <span className="h-px w-10 bg-[#D6B36A]" />
          </div>

          <h1 className="font-serif text-4xl font-medium leading-tight sm:text-6xl md:text-7xl lg:text-8xl">
            We'd Love To
            <br />
            <span className="italic text-[#D6B36A]">
              Hear From You.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-gray-200 sm:text-base sm:leading-8 md:text-lg">
            Every beautiful experience begins with a conversation.
            Get in touch with OBYNO JEWELRIES for product enquiries,
            orders, customer support and more.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <a
              href="#contact-form"
              className="inline-flex w-full items-center justify-center gap-3 bg-[#D6B36A] px-8 py-4 text-xs font-bold tracking-[2px] text-black transition duration-300 hover:bg-white sm:w-auto"
            >
              SEND US A MESSAGE
              <ArrowRight size={17} />
            </a>

            <Link
              to="/collections"
              className="inline-flex w-full items-center justify-center gap-3 border border-white/60 bg-black/20 px-8 py-4 text-xs font-bold tracking-[2px] text-white backdrop-blur-sm transition duration-300 hover:border-[#D6B36A] hover:text-[#D6B36A] sm:w-auto"
            >
              EXPLORE COLLECTION
              <ArrowRight size={17} />
            </Link>

          </div>

          <div className="mt-14 flex items-center justify-center gap-3 text-xs tracking-widest text-gray-300">
            <Gem size={16} className="text-[#D6B36A]" />
            <span>YOUR BEAUTY. YOUR STATEMENT.</span>
            <Gem size={16} className="text-[#D6B36A]" />
          </div>

        </div>

      </section>


      {/* =====================================
          CONTACT INFORMATION
      ====================================== */}

      <section className="px-5 py-20 sm:px-8 md:py-28">

        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#D6B36A]" />

              <Gem size={18} className="text-[#D6B36A]" />

              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#D6B36A]">
                GET IN TOUCH
              </span>

              <span className="h-px w-10 bg-[#D6B36A]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">
              We're Here For You
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-400 sm:text-base">
              Have a question or need assistance? Choose your preferred
              contact method and our team will be happy to assist you.
            </p>

          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group flex min-h-[260px] flex-col items-center justify-center border border-white/10 bg-[#111111] px-5 py-9 text-center transition duration-500 hover:-translate-y-2 hover:border-[#D6B36A]/60 hover:bg-[#151515]"
                >

                  <div className="flex h-16 w-16 items-center justify-center border border-[#D6B36A]/40 text-[#D6B36A] transition duration-500 group-hover:bg-[#D6B36A] group-hover:text-black">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-6 font-serif text-xl sm:text-2xl">
                    {item.title}
                  </h3>

                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.link.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        item.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="mt-4 break-words text-sm text-[#D6B36A] transition hover:text-white"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-4 text-sm text-[#D6B36A]">
                      {item.value}
                    </p>
                  )}

                  <p className="mt-3 max-w-[230px] text-xs leading-7 text-gray-500">
                    {item.description}
                    {!item.link && (
                      <span className="mt-1 block text-gray-400">
                        7:00 AM - 6:00 PM
                      </span>
                    )}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================
          CUSTOMER SUPPORT AND CONTACT FORM
      ====================================== */}

      <section
        id="contact-form"
        className="bg-[#101010] px-5 py-20 sm:px-8 md:py-28"
      >

        <div className="mx-auto max-w-6xl">

          {/* Section Heading */}
          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3 text-[#D6B36A]">
              <Headphones size={22} />

              <span className="text-xs font-semibold uppercase tracking-[3px]">
                CUSTOMER SUPPORT
              </span>
            </div>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
              Let's Start A
              <br />
              <span className="italic text-[#D6B36A]">
                Conversation.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
              Our team is ready to help you find the perfect jewellery,
              answer your questions and assist with your orders.
            </p>

          </div>


          {/* WhatsApp Support */}
          <div className="mx-auto mb-12 flex max-w-4xl flex-col items-center justify-between gap-7 border border-white/10 bg-[#080808] p-7 text-center sm:p-10 md:flex-row md:text-left">

            <div className="flex flex-col items-center gap-5 md:flex-row">

              <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#25D366]/10 text-[#25D366]">
                <MessageCircle size={30} />
              </div>

              <div>
                <h3 className="font-serif text-2xl">
                  Chat With Us On WhatsApp
                </h3>

                <p className="mt-2 max-w-lg text-sm leading-7 text-gray-400">
                  Need a quick response? Message us directly for
                  product information, orders and enquiries.
                </p>
              </div>

            </div>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello OBYNO JEWELRIES, I would like to make an enquiry."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-3 bg-[#25D366] px-7 py-4 text-xs font-bold tracking-widest text-black transition duration-300 hover:bg-white"
            >
              CHAT WITH US
              <ArrowRight size={17} />
            </a>

          </div>


          {/* Contact Form */}
          <div className="mx-auto max-w-4xl border border-white/10 bg-[#080808] p-6 sm:p-10 md:p-14">

            <div className="mb-10 text-center">

              <div className="mb-5 flex items-center justify-center gap-3 text-[#D6B36A]">
                <Mail size={21} />

                <span className="text-xs font-semibold uppercase tracking-[3px]">
                  SEND AN ENQUIRY
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl">
                How Can We Help You?
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                Fill in the details below and tell us what you need.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and Email */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                <div>
                  <label
                    htmlFor="name"
                    className="mb-3 block text-xs font-semibold tracking-wider text-gray-400"
                  >
                    FULL NAME
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full border border-white/10 bg-[#141414] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#D6B36A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-3 block text-xs font-semibold tracking-wider text-gray-400"
                  >
                    EMAIL ADDRESS
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                    className="w-full border border-white/10 bg-[#141414] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#D6B36A]"
                  />
                </div>

              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-3 block text-xs font-semibold tracking-wider text-gray-400"
                >
                  SUBJECT
                </label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  required
                  className="w-full border border-white/10 bg-[#141414] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#D6B36A]"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-3 block text-xs font-semibold tracking-wider text-gray-400"
                >
                  YOUR MESSAGE
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className="w-full resize-y border border-white/10 bg-[#141414] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#D6B36A]"
                />
              </div>

              {status && (
                <p
                  role="status"
                  className="text-center text-sm text-[#D6B36A]"
                >
                  {status}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-[#D6B36A] px-6 py-5 text-xs font-bold tracking-[2px] text-black transition duration-300 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B36A]"
              >
                SEND MESSAGE
                <Send size={17} />
              </button>

              <p className="text-center text-xs leading-6 text-gray-600">
                Submitting this form opens your email application
                with your enquiry prepared for sending.
              </p>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================
          STORE LOCATION
      ====================================== */}

      <section className="px-5 py-20 sm:px-8 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#D6B36A]" />

              <MapPin size={19} className="text-[#D6B36A]" />

              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#D6B36A]">
                FIND OUR STORE
              </span>

              <span className="h-px w-10 bg-[#D6B36A]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">
              Visit OBYNO JEWELRIES
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-400 sm:text-base">
              We look forward to welcoming you. Find our store
              location in Main Market, Onitsha.
            </p>

          </div>

          {/* Google Map */}
          <div className="overflow-hidden border border-white/10 bg-[#111111]">

            <div className="h-[320px] w-full sm:h-[400px] md:h-[480px]">
              <iframe
                title="OBYNO JEWELRIES Store Location"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Store Information */}
            <div className="px-5 py-12 text-center sm:px-10">

              <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#D6B36A]/40 text-[#D6B36A]">
                <MapPin size={27} />
              </div>

              <p className="mt-7 text-xs font-semibold uppercase tracking-[3px] text-[#D6B36A]">
                OUR STORE ADDRESS
              </p>

              <h3 className="mt-4 font-serif text-2xl sm:text-3xl">
                OBYNO JEWELRIES
              </h3>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-8 text-gray-400">
                {businessAddress}
              </p>

              <div className="mx-auto my-7 h-px max-w-sm bg-white/10" />

              <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-gray-300">
                <Clock size={18} className="text-[#D6B36A]" />
                Monday - Saturday
                <span className="text-gray-600">|</span>
                7:00 AM - 6:00 PM
              </div>

              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center justify-center gap-3 bg-[#D6B36A] px-8 py-4 text-xs font-bold tracking-widest text-black transition duration-300 hover:bg-white"
              >
                GET DIRECTIONS
                <ArrowRight size={17} />
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          FINAL CALL TO ACTION
      ====================================== */}

      <section className="relative overflow-hidden bg-[#111111] px-5 py-24 text-center sm:px-8 md:py-32">

        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D6B36A]/10 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <Sparkles
            size={30}
            className="mx-auto mb-7 text-[#D6B36A]"
          />

          <p className="mb-6 text-xs font-semibold uppercase tracking-[3px] text-[#D6B36A]">
            EXPERIENCE TRUE ELEGANCE
          </p>

          <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">
            Your Elegance
            <br />
            <span className="italic text-[#D6B36A]">
              Starts With OBYNO.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
            Explore our jewellery collections and discover
            beautiful pieces that express your personality,
            confidence and individual style.
          </p>

          <Link
            to="/collections"
            className="mt-9 inline-flex items-center justify-center gap-3 bg-[#D6B36A] px-8 py-5 text-xs font-bold tracking-[2px] text-black transition duration-300 hover:bg-white"
          >
            SHOP OUR COLLECTION
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Contact;