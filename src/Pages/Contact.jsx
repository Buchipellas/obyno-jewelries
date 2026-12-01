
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
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // Replace with your actual business details
  const businessEmail = "onyebuchigodstime.u@gmail.com";
  const whatsappNumber = "2348108847287";
  const phoneNumber = "+234 810 884 7287";

  const businessAddress =
    "Main Market, Onitsha, Anambra State, Nigeria";

  const mapEmbedUrl =
    "https://www.google.com/maps?q=Main%20Market%2C%20Onitsha%2C%20Anambra%20State%2C%20Nigeria&output=embed";

  const mapDirectionsUrl =
    "https://www.google.com/maps/search/?api=1&query=Main%20Market%2C%20Onitsha%2C%20Anambra%20State%2C%20Nigeria";

  // Contact Information
  const contactDetails = [
    {
      icon: <Phone size={25} />,
      title: "Call Us",
      value: phoneNumber,
      description: "Speak directly with our customer care team.",
      link: "tel:+2348108847287",
    },
    {
      icon: <Mail size={25} />,
      title: "Email Us",
      value: businessEmail,
      description: "Send us your questions and enquiries.",
      link: `mailto:${businessEmail}`,
    },
    {
      icon: <MapPin size={25} />,
      title: "Visit Our Store",
      value: "Onitsha, Nigeria",
      description: "We would love to welcome you to our store.",
      link: mapDirectionsUrl,
    },
    {
      icon: <Clock size={25} />,
      title: "Opening Hours",
      value: "Monday - Saturday",
      description: "7:00 AM - 6:00 PM",
      link: null,
    },
  ];

  // Handle Form Inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submission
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

    setStatus("Your email application is opening.");

    window.location.href = mailtoLink;
  };

  return (
    <main className="overflow-hidden bg-[#080808] text-white">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden md:min-h-[750px]">

        {/* Background Video */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/Images/contact-poster.jpg"
            className="h-full w-full object-cover"
          >
            <source
              src="/videos/contact-hero.mp4"
              type="video/mp4"
            />
          </video>

          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/30 to-black/50" />
        </div>

        {/* Gold Glow */}
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-20 text-center">

          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#D4AF37]" />

            <Sparkles size={19} className="text-[#D4AF37]" />

            <p className="text-xs uppercase tracking-[5px] text-[#D4AF37]">
              OBYNO JEWELRIES
            </p>

            <span className="h-px w-12 bg-[#D4AF37]" />
          </div>

          <h1 className="font-serif text-5xl leading-tight sm:text-6xl md:text-8xl">
            We'd Love To
            <br />
            <span className="italic text-[#D4AF37]">
              Hear From You.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-gray-300 md:text-lg">
            Every beautiful experience begins with a conversation.
            Contact OBYNO JEWELRIES for product enquiries, orders,
            assistance and everything luxury.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">

            <a
              href="#contact-form"
              className="inline-flex items-center gap-3 bg-[#D4AF37] px-8 py-4 text-xs font-bold tracking-[2px] text-black transition duration-300 hover:bg-white"
            >
              SEND US A MESSAGE
              <ArrowRight size={18} />
            </a>

            <Link
              to="/collections"
              className="inline-flex items-center gap-3 border border-white/40 px-8 py-4 text-xs font-bold tracking-[2px] text-white transition duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              EXPLORE COLLECTION
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-[#080808] to-transparent" />

      </section>


      {/* =====================================
          CENTERED CONTACT INFORMATION
      ====================================== */}

      <section className="bg-[#080808] px-5 py-24 md:px-10 md:py-28">

        <div className="mx-auto flex w-full max-w-7xl flex-col items-center">

          {/* Heading */}
          <div className="mx-auto mb-16 w-full max-w-2xl text-center">

            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#D4AF37]" />

              <Gem size={18} className="text-[#D4AF37]" />

              <span className="text-xs font-semibold uppercase tracking-[5px] text-[#D4AF37]">
                CONTACT INFORMATION
              </span>

              <span className="h-px w-12 bg-[#D4AF37]" />
            </div>

            <h2 className="font-serif text-4xl text-white sm:text-5xl md:text-6xl">
              Let's Connect
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-8 text-gray-400 md:text-base">
              We are always happy to hear from you. Reach out to our
              team through any of the contact options below. We are
              here to make your shopping experience exceptional.
            </p>

          </div>

          {/* Contact Cards */}
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 justify-items-center gap-7 sm:grid-cols-2 lg:grid-cols-4">

            {contactDetails.map((item, index) => (
              <div
                key={index}
                className="group flex w-full max-w-[300px] flex-col items-center justify-center border border-white/10 bg-[#111111] px-6 py-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/60"
              >

                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center border border-[#D4AF37]/40 text-[#D4AF37] transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="mt-7 text-center font-serif text-2xl text-white">
                  {item.title}
                </h3>

                {/* Contact Value */}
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
                    className="mt-4 break-words text-center text-sm text-[#D4AF37] transition hover:text-white"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-4 text-center text-sm text-[#D4AF37]">
                    {item.value}
                  </p>
                )}

                {/* Description */}
                <p className="mt-4 text-center text-xs leading-7 text-gray-500">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          CONTACT FORM SECTION
      ====================================== */}

      <section
        id="contact-form"
        className="bg-[#101010] px-5 py-20 md:px-10 md:py-28"
      >

        <div className="mx-auto max-w-4xl">

          {/* Form Heading */}
          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3 text-[#D4AF37]">
              <Headphones size={23} />

              <span className="text-xs uppercase tracking-[4px]">
                CUSTOMER SUPPORT
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Let's Start A
              <br />
              <span className="italic text-[#D4AF37]">
                Conversation.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-gray-400 md:text-base">
              Whether you need help choosing the perfect jewellery,
              want to make an enquiry or need assistance with an order,
              our team is ready to help you.
            </p>

          </div>


          {/* WhatsApp Card */}
          <div className="mx-auto mb-12 max-w-2xl border border-white/10 bg-[#080808] p-7 text-center md:p-10">

            <div className="mx-auto flex h-16 w-16 items-center justify-center bg-[#25D366]/10 text-[#25D366]">
              <MessageCircle size={30} />
            </div>

            <h3 className="mt-6 font-serif text-3xl">
              Chat With Us
            </h3>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-400">
              Need a quick response? Send us a message directly on
              WhatsApp and let us assist you with your enquiries and orders.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello OBYNO JEWELRIES, I would like to make an enquiry."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-3 bg-[#25D366] px-8 py-4 text-xs font-bold tracking-widest text-black transition duration-300 hover:bg-white"
            >
              CHAT ON WHATSAPP
              <ArrowRight size={17} />
            </a>

          </div>


          {/* Contact Form */}
          <div className="mx-auto max-w-3xl border border-white/10 bg-[#080808] p-6 sm:p-10 md:p-14">

            <div className="mb-10 text-center">

              <div className="mb-5 flex items-center justify-center gap-3 text-[#D4AF37]">
                <Mail size={22} />

                <span className="text-xs uppercase tracking-[4px]">
                  SEND US A MESSAGE
                </span>
              </div>

              <h3 className="font-serif text-3xl md:text-4xl">
                We'd Love To Help.
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                Complete the form below and tell us how we can assist you.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="mb-3 block text-xs tracking-widest text-gray-400">
                  YOUR FULL NAME
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-white/10 bg-[#111111] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs tracking-widest text-gray-400">
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-white/10 bg-[#111111] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs tracking-widest text-gray-400">
                  SUBJECT
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  required
                  className="w-full border border-white/10 bg-[#111111] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs tracking-widest text-gray-400">
                  YOUR MESSAGE
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className="w-full resize-none border border-white/10 bg-[#111111] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37]"
                />
              </div>

              {status && (
                <p
                  role="status"
                  className="text-center text-sm text-[#D4AF37]"
                >
                  {status}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-4 bg-[#D4AF37] py-5 text-xs font-bold tracking-[3px] text-black transition duration-500 hover:bg-white"
              >
                SEND MESSAGE
                <Send size={17} />
              </button>

              <p className="text-center text-xs text-gray-600">
                Your email application will open to send your enquiry.
              </p>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================
          STORE LOCATION
      ====================================== */}

      <section className="px-5 py-20 md:px-10 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#D4AF37]" />

              <MapPin size={18} className="text-[#D4AF37]" />

              <span className="text-xs uppercase tracking-[5px] text-[#D4AF37]">
                FIND OUR STORE
              </span>

              <span className="h-px w-10 bg-[#D4AF37]" />
            </div>

            <h2 className="font-serif text-4xl md:text-6xl">
              Visit OBYNO JEWELRIES
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-400">
              We would love to welcome you. Find our location at
              Main Market, Onitsha.
            </p>

          </div>

          {/* Google Map */}
          <div className="overflow-hidden border border-white/10 bg-[#111111]">

            <div className="h-[350px] w-full md:h-[500px]">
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

            {/* Centered Store Details */}
            <div className="px-6 py-12 text-center md:px-12">

              <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#D4AF37]/40 text-[#D4AF37]">
                <MapPin size={28} />
              </div>

              <p className="mt-7 text-xs uppercase tracking-[4px] text-[#D4AF37]">
                OUR ADDRESS
              </p>

              <h3 className="mt-4 font-serif text-3xl">
                OBYNO JEWELRIES
              </h3>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-gray-400">
                {businessAddress}
              </p>

              <div className="mx-auto my-8 h-px max-w-sm bg-white/10" />

              <div className="flex items-center justify-center gap-3 text-sm text-gray-300">
                <Clock size={19} className="text-[#D4AF37]" />
                Monday - Saturday
              </div>

              <p className="mt-3 text-xs text-gray-500">
                7:00 AM - 6:00 PM
              </p>

              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center justify-center gap-3 bg-[#D4AF37] px-8 py-4 text-xs font-bold tracking-widest text-black transition duration-300 hover:bg-white"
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

      <section className="relative overflow-hidden bg-[#101010] px-6 py-24 text-center md:py-32">

        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <Sparkles
            size={32}
            className="mx-auto mb-7 text-[#D4AF37]"
          />

          <p className="mb-6 text-xs uppercase tracking-[5px] text-[#D4AF37]">
            EXPERIENCE TRUE ELEGANCE
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            Your Elegance
            <br />
            <span className="italic text-[#D4AF37]">
              Starts With OBYNO.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-400 md:text-base">
            Explore our beautiful jewellery collections and discover
            pieces that express your personality, confidence and style.
          </p>

          <Link
            to="/collections"
            className="mt-9 inline-flex items-center gap-4 bg-[#D4AF37] px-9 py-5 text-xs font-bold tracking-[2px] text-black transition duration-300 hover:bg-white"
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
