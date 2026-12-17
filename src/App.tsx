import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Calendar,
  Heart,
  Layers,
  MapPin,
  Star,
  Check,
  AlertCircle,
  CheckCircle2,
  ZoomIn,
} from "lucide-react";

const BUSINESS_ADDRESS_LINES = [
  "Dkoran2 Event Planning",
  "1332 Commerce Ave, Unit 17",
  "Bronx, NY 10461",
  "United States",
];

// --- Brand Emblem ---
const DkoranLogo = ({ lightText = true }: { lightText?: boolean }) => (
  <a href="#home" className="flex items-center gap-3 group">
    <div className="w-10 h-10 rounded-full border border-[#D4AF6A]/70 bg-[#09090B] flex items-center justify-center group-hover:border-[#D4AF6A] transition-colors">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#D4AF6A"
        strokeWidth="1.6"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <polygon points="12 2 22 12 12 22 2 12 12 2" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    </div>
    <div className="flex flex-col leading-none">
      <span
        className={`font-heading font-bold tracking-[0.18em] uppercase text-lg sm:text-xl ${
          lightText ? "text-[#FAF7F2]" : "text-[#09090B]"
        }`}
      >
        DKORAN2
      </span>
      <span className="text-[9px] font-body uppercase tracking-[0.26em] text-[#D4AF6A] mt-1 font-medium">
        EVENT PLANNING
      </span>
    </div>
  </a>
);

// --- Types ---
interface ServiceItem {
  title: string;
  description: string;
  image: string;
}

interface GalleryPhoto {
  id: number;
  title: string;
  category: string;
  image: string;
}

interface ReviewItem {
  reviewer: string;
  quote: string;
}

interface FaqItem {
  q: string;
  a: string;
}

// --- Data ---
const SERVICES: ServiceItem[] = [
  {
    title: "Event Planning",
    description:
      "From initial ideas to event-day execution, we help coordinate the details that bring your celebration together.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Event Decoration & Styling",
    description:
      "Beautifully styled event spaces designed around your vision, theme, and occasion.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Sweet 16 Celebrations",
    description:
      "Create a celebration that feels extraordinary, with memorable decorations and carefully coordinated details.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Birthday Celebrations",
    description:
      "Personalized party styling and event setups for birthdays worth celebrating.",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Special Occasion Events",
    description:
      "Thoughtful event styling and coordination for meaningful milestones and gatherings.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Event Setup & Breakdown",
    description:
      "Professional on-site coordination to help ensure the event space is prepared and the finishing details are handled.",
    image:
      "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Custom Event Concepts",
    description:
      "Have a specific theme or creative vision? Work with the team to explore ideas and create an event that reflects your style.",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=900&q=80",
  },
];

const GALLERY_CATEGORIES = [
  "All Events",
  "Sweet 16",
  "Birthday Celebrations",
  "Event Decorations",
  "Table Styling",
  "Backdrops & Decor",
  "Special Occasions",
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    title: "Celebration Backdrop & Lighting (Illustrative Image)",
    category: "Sweet 16",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Festive Birthday Styling (Illustrative Image)",
    category: "Birthday Celebrations",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Floral & Candlelit Event Decor (Illustrative Image)",
    category: "Event Decorations",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Styled Dining & Table Setting (Illustrative Image)",
    category: "Table Styling",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Statement Celebration Backdrop (Illustrative Image)",
    category: "Backdrops & Decor",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Evening Milestone Gathering (Illustrative Image)",
    category: "Special Occasions",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "The Consultation",
    desc: "Tell us about your event, your ideas, your preferred style, and what you want the experience to feel like.",
  },
  {
    num: "02",
    title: "Creative Planning",
    desc: "We discuss ideas, styling direction, and the details needed to bring your vision together.",
  },
  {
    num: "03",
    title: "Event Preparation",
    desc: "Our team organizes the agreed details and prepares for the event setup.",
  },
  {
    num: "04",
    title: "The Big Day",
    desc: "From on-site execution to breakdown, we focus on delivering an organized experience so you can enjoy your celebration.",
  },
];

const REVIEWS: ReviewItem[] = [
  {
    reviewer: "Katie Ventura",
    quote: "Their work is absolutely beautiful — you ask for it, they give it to you!",
  },
  {
    reviewer: "Enny Acosta",
    quote: "All I can say is that I have received the best service ever.",
  },
  {
    reviewer: "Chantal Jimenez",
    quote: "No words can describe how beautiful and breathtaking the decor and food was.",
  },
];

const FAQS: FaqItem[] = [
  {
    q: "What types of events do you plan?",
    a: "Dkoran2 focuses on event planning and decoration, including celebrations such as Sweet 16 events and other special occasions. Contact the team to discuss your specific event.",
  },
  {
    q: "Can I share my own event theme or inspiration?",
    a: "Absolutely. The planning process begins with understanding your vision and discussing ideas that suit your celebration.",
  },
  {
    q: "Do you help with event coordination?",
    a: "The team is recognized for organized coordination, from initial consultations through on-site execution and breakdown.",
  },
  {
    q: "Can I schedule a consultation?",
    a: "Contact Dkoran2 to discuss your event and arrange an initial conversation.",
  },
  {
    q: "Where is Dkoran2 Event Planning located?",
    a: "The supplied business address is 1332 Commerce Ave, Unit 17, Bronx, NY 10461.",
  },
  {
    q: "How do I get a quote?",
    a: "Share your event type, date, guest estimate, location, and ideas with the team to discuss your requirements.",
  },
  {
    q: "Do you offer custom decorations?",
    a: "Dkoran2 is known for detailed event decor and personalized styling. Contact the team to discuss your preferred theme and requirements.",
  },
];

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCat, setActiveCat] = useState("All Events");
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formState, setFormState] = useState({
    fullName: "",
    email: "",
    phone: "",
    eventType: "Sweet 16",
    eventDate: "",
    guests: "",
    location: "",
    vision: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const selectServiceAndScroll = (serviceTitle: string) => {
    const mappedType = serviceTitle.includes("Sweet 16")
      ? "Sweet 16"
      : serviceTitle.includes("Birthday")
      ? "Birthday"
      : "Other";
    setFormState((prev) => ({
      ...prev,
      eventType: mappedType,
      vision: prev.vision || `Interested in: ${serviceTitle}`,
    }));
    setDemoSubmitted(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!formState.fullName.trim()) errs.fullName = "Full name is required.";
    if (!formState.email.trim()) errs.email = "Email address is required.";
    if (!formState.phone.trim()) errs.phone = "Phone number is required.";
    if (!formState.vision.trim())
      errs.vision = "Please share a short description of your vision.";

    setFormErrors(errs);
    if (Object.keys(errs).length === 0) {
      setDemoSubmitted(true);
    }
  };

  const filteredPhotos =
    activeCat === "All Events"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCat);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Our Process", href: "#process" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#09090B] selection:bg-[#D4AF6A] selection:text-[#09090B] overflow-x-clip">
      {/* 1. Sticky Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#09090B]/92 backdrop-blur-md border-[#25252D] py-3.5 shadow-xl"
            : "bg-[#09090B]/70 backdrop-blur-sm border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <DkoranLogo lightText />

          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-xs uppercase tracking-[0.15em] text-[#FAF7F2]/80 hover:text-[#D4AF6A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#D4AF6A] hover:bg-[#B58E47] text-[#09090B] font-body text-xs font-semibold uppercase tracking-[0.16em] px-5 py-2.5 rounded-sm transition-all"
            >
              Plan Your Event
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href="#contact"
              className="bg-[#D4AF6A] text-[#09090B] font-body text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 rounded-sm"
            >
              Plan Event
            </a>
            <button
              aria-label="Toggle navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-[#FAF7F2] hover:text-[#D4AF6A]"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#121216] border-b border-[#25252D] overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-body text-sm uppercase tracking-[0.14em] text-[#FAF7F2]/85 hover:text-[#D4AF6A] py-2 border-b border-[#25252D]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 bg-[#D4AF6A] text-[#09090B] text-center font-body text-xs font-semibold uppercase tracking-[0.16em] py-3.5 rounded-sm"
                >
                  Plan Your Event
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#09090B]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/82 to-[#09090B]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/55" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-3xl"
          >
            <p className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A] mb-4">
              CREATING MOMENTS THAT LAST FOREVER
            </p>

            <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-[#FAF7F2] mb-6">
              Your Vision. Our Creativity.{" "}
              <span className="text-[#D4AF6A] italic font-semibold">
                An Unforgettable
              </span>{" "}
              Celebration.
            </h1>

            <p className="font-body text-base sm:text-lg text-[#FAF7F2]/80 max-w-xl leading-relaxed mb-8">
              From breathtaking decorations to seamless event coordination,
              Dkoran2 Event Planning brings your ideas to life with creativity,
              care, and attention to every detail.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#D4AF6A] hover:bg-[#B58E47] text-[#09090B] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
              >
                <span>Start Planning Your Event</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center gap-2 bg-[#121216]/85 hover:bg-[#1C1C22] border border-[#D4AF6A]/40 text-[#FAF7F2] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
              >
                Explore Our Work
              </a>
            </div>

            <p className="font-body text-xs uppercase tracking-[0.2em] text-[#FAF7F2]/70 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span>Based in the Bronx, New York</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. About Us — The People Behind the Experience */}
      <section
        id="about"
        className="py-24 bg-[#FAF7F2] border-b border-[#E3DCD0]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 rounded-sm overflow-hidden border border-[#E3DCD0] bg-white p-2.5 shadow-sm"
          >
            <img
              src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80"
              alt="Styled celebration setup by Dkoran2 Event Planning"
              loading="lazy"
              className="w-full h-[430px] object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#B58E47]">
              About Dkoran2 Event Planning
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#09090B] mt-2 leading-[1.06]">
              More Than Event Planning. We Create Experiences.
            </h2>

            <div className="space-y-4 font-body text-sm sm:text-base text-[#59524A] mt-5 leading-relaxed">
              <p>
                At Dkoran2 Event Planning, every celebration begins with a
                vision. We work closely with our clients to understand their
                ideas, bring thoughtful creative direction, and transform special
                occasions into beautifully coordinated experiences.
              </p>
              <p>
                From the first consultation to the final event setup and
                breakdown, our team focuses on the details that make each
                celebration memorable.
              </p>
              <p>
                Our goal is simple: to make your event beautiful, organized, and
                enjoyable — so you can focus on making memories.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                {
                  icon: Sparkles,
                  title: "Creativity",
                  desc: "Thoughtful designs and personalized event details that bring each client's vision to life.",
                },
                {
                  icon: Calendar,
                  title: "Coordination",
                  desc: "Organized planning and attentive execution from consultation through event breakdown.",
                },
                {
                  icon: Heart,
                  title: "Care",
                  desc: "Patient guidance, thoughtful suggestions, and a professional team that puts clients at ease.",
                },
              ].map((val) => (
                <div
                  key={val.title}
                  className="p-5 rounded-sm bg-[#EFE9DF] border border-[#E3DCD0]"
                >
                  <val.icon className="w-4 h-4 text-[#B58E47] mb-2.5" />
                  <h3 className="font-heading font-bold text-2xl text-[#09090B]">
                    {val.title}
                  </h3>
                  <p className="font-body text-xs text-[#59524A] mt-1.5 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Our Services — Event Planning & Decoration */}
      <section id="services" className="py-24 bg-[#EFE9DF]/70">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#B58E47]">
              Services &amp; Styling
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#09090B] mt-2 leading-[1.06]">
              Everything Comes Together Beautifully
            </h2>
            <p className="font-body text-sm sm:text-base text-[#59524A] mt-3 leading-relaxed">
              Every event deserves thoughtful planning, beautiful details, and a
              team that cares about getting it right.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="group bg-[#FAF7F2] border border-[#E3DCD0] hover:border-[#D4AF6A] rounded-sm overflow-hidden flex flex-col shadow-sm transition-all"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-2xl text-[#09090B]">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-[#59524A] mt-2 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => selectServiceAndScroll(service.title)}
                    className="mt-5 pt-4 border-t border-[#E3DCD0] inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#B58E47] hover:text-[#09090B] text-left transition-colors"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Experiences — Sweet 16 & Signature Events */}
      <section className="py-24 bg-[#09090B] text-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
              Signature Celebrations
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#FAF7F2] mt-2 leading-[1.05]">
              Celebrations Designed to Make an Entrance
            </h2>
            <p className="font-body text-sm sm:text-base text-[#FAF7F2]/75 mt-3 leading-relaxed">
              From the first impression to the final details, every element helps
              create an unforgettable celebration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80"
                alt="Statement celebration backdrop and lighting"
                loading="lazy"
                className="w-full h-72 object-cover rounded-sm border border-[#25252D]"
              />
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80"
                alt="Styled tables and floral details"
                loading="lazy"
                className="w-full h-72 object-cover rounded-sm border border-[#25252D]"
              />
            </div>

            <div className="lg:col-span-5">
              <ul className="space-y-3 font-body text-sm text-[#FAF7F2]/85">
                {[
                  "Elegant Sweet 16 decorations",
                  "Statement backdrops",
                  "Beautifully styled tables",
                  "Coordinated event color palettes",
                  "Floral and decorative details",
                  "Special celebration setups",
                ].map((el) => (
                  <li
                    key={el}
                    className="flex items-center gap-3 p-3.5 rounded-sm bg-[#121216] border border-[#25252D]"
                  >
                    <Check className="w-4 h-4 text-[#D4AF6A] shrink-0" />
                    <span>{el}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Featured Sweet 16 Banner */}
          <div className="p-8 sm:p-10 rounded-sm bg-[#121216] border border-[#D4AF6A]/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="font-body text-[11px] uppercase tracking-[0.22em] text-[#D4AF6A] block">
                Sweet 16 Spotlight
              </span>
              <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#FAF7F2] mt-1">
                Your Sweet 16. Your Style. Your Moment.
              </h3>
            </div>
            <a
              href="#contact"
              onClick={() => selectServiceAndScroll("Sweet 16 Celebrations")}
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#D4AF6A] hover:bg-[#B58E47] text-[#09090B] font-body text-xs font-semibold uppercase tracking-[0.16em] px-7 py-4 rounded-sm transition-all"
            >
              <span>Let's Design Your Celebration</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. Portfolio & Event Gallery */}
      <section id="gallery" className="py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#B58E47]">
                Event Inspiration
              </span>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#09090B] mt-2 leading-[1.06]">
                A Look at the Moments We've Helped Create
              </h2>
              <p className="font-body text-sm sm:text-base text-[#59524A] mt-2">
                Explore event inspiration, beautiful decorations, and carefully
                styled celebrations.
              </p>
              <p className="font-body text-xs text-[#7D746A] mt-1">
                * Illustrative event styling photography shown until actual
                Dkoran2 portfolio images are added.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`font-body text-xs px-3.5 py-2 rounded-sm border transition-all ${
                    activeCat === cat
                      ? "bg-[#09090B] border-[#09090B] text-[#FAF7F2] font-semibold"
                      : "bg-white border-[#E3DCD0] text-[#59524A] hover:border-[#D4AF6A]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo, idx) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setLightboxPhoto(photo)}
                className="break-inside-avoid group relative rounded-sm overflow-hidden bg-white border border-[#E3DCD0] shadow-sm cursor-pointer"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    idx % 2 === 0 ? "h-72" : "h-80"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent" />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#09090B]/80 text-[#D4AF6A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF6A]">
                    {photo.category}
                  </span>
                  <h3 className="font-heading font-semibold text-xl text-[#FAF7F2] mt-0.5">
                    {photo.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 p-8 rounded-sm bg-[#EFE9DF] border border-[#E3DCD0] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading font-bold text-3xl text-[#09090B]">
                Have a Vision of Your Own?
              </h3>
              <p className="font-body text-sm text-[#59524A] mt-1">
                Tell us about your event ideas and let's plan your celebration.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 inline-flex items-center gap-2 bg-[#09090B] hover:bg-[#1C1C22] text-[#D4AF6A] font-body text-xs font-semibold uppercase tracking-[0.16em] px-7 py-3.5 rounded-sm transition-all"
            >
              <span>Let's Bring It to Life</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 bg-[#09090B]/92 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              aria-label="Close image preview"
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-[#121216] border border-[#25252D] text-[#FAF7F2] hover:text-[#D4AF6A]"
            >
              <X size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-sm overflow-hidden bg-[#121216] border border-[#25252D]"
            >
              <img
                src={lightboxPhoto.image}
                alt={lightboxPhoto.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-4">
                <span className="font-body text-[10px] uppercase tracking-widest text-[#D4AF6A]">
                  {lightboxPhoto.category}
                </span>
                <p className="font-heading font-semibold text-xl text-[#FAF7F2]">
                  {lightboxPhoto.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Our Process — From Vision to Celebration */}
      <section
        id="process"
        className="py-24 bg-[#EFE9DF] border-y border-[#E3DCD0]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#B58E47]">
              How We Work
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#09090B] mt-2 leading-[1.06]">
              Planning Made Simple. Celebrating Made Special.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-sm bg-[#FAF7F2] border border-[#E3DCD0] shadow-sm"
              >
                <span className="font-heading font-bold text-3xl text-[#D4AF6A]">
                  Step {step.num}
                </span>
                <h3 className="font-heading font-bold text-2xl text-[#09090B] mt-1">
                  {step.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#59524A] mt-2.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Dkoran2 Event Planning? */}
      <section className="py-24 bg-[#09090B] text-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
              Why Dkoran2
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#FAF7F2] mt-2 leading-[1.05]">
              Beautiful Details. Thoughtful Planning. Peace of Mind.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Personalized Attention",
                desc: "We take the time to understand your vision and offer thoughtful suggestions along the way.",
              },
              {
                title: "Stress-Free Coordination",
                desc: "Organized communication and event execution help make the planning experience smoother.",
              },
              {
                title: "Creative Styling",
                desc: "Carefully considered decorative details help transform event spaces into memorable settings.",
              },
              {
                title: "Professional Team",
                desc: "A calm, attentive team focused on making clients feel supported throughout the process.",
              },
              {
                title: "Attention to Detail",
                desc: "From the initial ideas to on-site setup, every detail matters.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-sm bg-[#121216] border border-[#25252D]"
              >
                <Layers className="w-4 h-4 text-[#D4AF6A] mb-3" />
                <h3 className="font-heading font-bold text-2xl text-[#FAF7F2]">
                  {item.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#FAF7F2]/75 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Reviews & Testimonials */}
      <section id="reviews" className="py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#B58E47]">
                Client Feedback
              </span>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#09090B] mt-2">
                Kind Words From Our Clients
              </h2>
            </div>

            <div className="p-4 rounded-sm bg-[#EFE9DF] border border-[#E3DCD0] flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-[#D4AF6A]">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-[#D4AF6A]" />
                ))}
              </div>
              <span className="font-body text-sm font-semibold text-[#09090B]">
                4.8 / 5 — 25 Google Reviews
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <blockquote
                key={rev.reviewer}
                className="p-7 rounded-sm bg-white border border-[#E3DCD0] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-[#D4AF6A] mb-4">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-[#D4AF6A]" />
                    ))}
                  </div>
                  <p className="font-heading italic text-2xl text-[#09090B] leading-snug">
                    "{rev.quote}"
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#E3DCD0] font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#59524A]">
                  — {rev.reviewer}
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-10">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#B58E47] hover:text-[#09090B] transition-colors"
            >
              <span>See What Clients Are Saying</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 10. The Dkoran2 Experience */}
      <section className="relative py-28 overflow-hidden bg-[#09090B] text-[#FAF7F2]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#09090B]/82" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
            The Dkoran2 Experience
          </span>
          <h2 className="font-heading font-bold text-4xl sm:text-6xl text-[#FAF7F2] mt-2 leading-[1.04]">
            Enjoy the Celebration. We'll Focus on the Details.
          </h2>
          <p className="font-body text-sm sm:text-base text-[#FAF7F2]/80 mt-4 max-w-2xl mx-auto leading-relaxed">
            Your special occasion should be about enjoying the people and moments
            that matter. With thoughtful planning, attentive coordination, and
            beautiful styling, Dkoran2 helps make the experience feel effortless.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 bg-[#D4AF6A] hover:bg-[#B58E47] text-[#09090B] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
          >
            <span>Start Your Event Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 11. Contact & Event Inquiry Section */}
      <section id="contact" className="py-24 bg-[#EFE9DF]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Verified Address & Location Block */}
          <div className="lg:col-span-5">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#B58E47]">
              Event Consultation
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#09090B] mt-2 leading-[1.05]">
              Let's Start Planning Something Beautiful
            </h2>
            <p className="font-body text-sm sm:text-base text-[#59524A] mt-3 leading-relaxed">
              Tell us about your upcoming celebration. Share your ideas, your
              preferred date, and the experience you want to create.
            </p>

            <div className="mt-7 p-6 rounded-sm bg-[#FAF7F2] border border-[#E3DCD0]">
              <div className="flex items-center gap-2 text-[#B58E47] font-body text-xs font-semibold uppercase tracking-[0.18em] mb-2">
                <MapPin className="w-4 h-4" />
                <span>Bronx Studio Location</span>
              </div>
              {BUSINESS_ADDRESS_LINES.map((line) => (
                <p
                  key={line}
                  className="font-body text-sm text-[#09090B] leading-relaxed"
                >
                  {line}
                </p>
              ))}
              <p className="font-body text-xs text-[#7D746A] mt-3">
                Direct phone, email, and social links are displayed once
                supplied by Dkoran2 Event Planning.
              </p>
            </div>
          </div>

          {/* Right: Event Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#E3DCD0] rounded-sm p-6 sm:p-8 shadow-sm">
            <p className="font-body text-xs text-[#7D746A] bg-[#EFE9DF] border border-[#E3DCD0] px-3.5 py-2 rounded-sm mb-5">
              Frontend demonstration only — no backend or form submission service
              is connected, so inquiries are not transmitted automatically.
            </p>

            {demoSubmitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#B58E47] mx-auto mb-3" />
                <h3 className="font-heading font-bold text-3xl text-[#09090B]">
                  Inquiry Preview Recorded (Demo)
                </h3>
                <p className="font-body text-sm text-[#59524A] max-w-md mx-auto mt-2 leading-relaxed">
                  Your {formState.eventType} inquiry notes for{" "}
                  <span className="font-medium text-[#09090B]">
                    {formState.fullName}
                  </span>{" "}
                  are displayed here locally. Connect a backend or form endpoint
                  to receive live submissions.
                </p>
                <button
                  type="button"
                  onClick={() => setDemoSubmitted(false)}
                  className="mt-6 bg-[#09090B] text-[#D4AF6A] font-body text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-sm"
                >
                  Edit Inquiry Fields
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleInquirySubmit}
                noValidate
                className="space-y-4 font-body"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#59524A] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState({ ...formState, fullName: e.target.value })
                      }
                      className="w-full bg-white border border-[#E3DCD0] rounded-sm px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#D4AF6A]"
                    />
                    {formErrors.fullName && (
                      <p className="text-xs text-[#B58E47] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-[#59524A] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full bg-white border border-[#E3DCD0] rounded-sm px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#D4AF6A]"
                    />
                    {formErrors.email && (
                      <p className="text-xs text-[#B58E47] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#59524A] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      className="w-full bg-white border border-[#E3DCD0] rounded-sm px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#D4AF6A]"
                    />
                    {formErrors.phone && (
                      <p className="text-xs text-[#B58E47] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {formErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-[#59524A] mb-1">
                      Type of Event
                    </label>
                    <select
                      value={formState.eventType}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          eventType: e.target.value,
                        })
                      }
                      className="w-full bg-white border border-[#E3DCD0] rounded-sm px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#D4AF6A]"
                    >
                      <option value="Sweet 16">Sweet 16</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Corporate Event">Corporate Event</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-[#59524A] mb-1">
                      Preferred Event Date
                    </label>
                    <input
                      type="date"
                      value={formState.eventDate}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          eventDate: e.target.value,
                        })
                      }
                      className="w-full bg-white border border-[#E3DCD0] rounded-sm px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#D4AF6A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#59524A] mb-1">
                      Estimated Number of Guests
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formState.guests}
                      onChange={(e) =>
                        setFormState({ ...formState, guests: e.target.value })
                      }
                      placeholder="e.g. 100"
                      className="w-full bg-white border border-[#E3DCD0] rounded-sm px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#D4AF6A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#59524A] mb-1">
                      Event Location
                    </label>
                    <input
                      type="text"
                      value={formState.location}
                      onChange={(e) =>
                        setFormState({ ...formState, location: e.target.value })
                      }
                      placeholder="Bronx / NYC"
                      className="w-full bg-white border border-[#E3DCD0] rounded-sm px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#D4AF6A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#59524A] mb-1">
                    Description of Your Vision *
                  </label>
                  <textarea
                    rows={4}
                    value={formState.vision}
                    onChange={(e) =>
                      setFormState({ ...formState, vision: e.target.value })
                    }
                    placeholder="Tell us about your theme, colors, decor ideas, and celebration..."
                    className="w-full bg-white border border-[#E3DCD0] rounded-sm px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#D4AF6A] resize-none"
                  />
                  {formErrors.vision && (
                    <p className="text-xs text-[#B58E47] mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {formErrors.vision}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#09090B] hover:bg-[#1C1C22] text-[#D4AF6A] font-body text-xs font-semibold uppercase tracking-[0.16em] py-4 rounded-sm transition-all"
                >
                  Send Event Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 12. FAQ Section */}
      <section className="py-24 bg-[#FAF7F2]">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#B58E47]">
              FAQ
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#09090B] mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-sm bg-white border border-[#E3DCD0] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-xl text-[#09090B] pr-4">
                      {item.q}
                    </span>
                    <span className="font-body text-lg text-[#B58E47] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 font-body text-sm text-[#59524A] leading-relaxed border-t border-[#E3DCD0] pt-4">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-[#09090B] text-[#FAF7F2] border-t border-[#25252D] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#25252D]">
            <div>
              <DkoranLogo lightText />
              <p className="font-body text-xs text-[#FAF7F2]/75 leading-relaxed mt-4">
                Beautifully planned. Thoughtfully styled. Unforgettable
                moments.
              </p>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#D4AF6A] mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 font-body text-xs text-[#FAF7F2]/75">
                {[
                  { label: "Home", href: "#home" },
                  { label: "About Us", href: "#about" },
                  { label: "Services", href: "#services" },
                  { label: "Gallery", href: "#gallery" },
                  { label: "Our Process", href: "#process" },
                  { label: "Reviews", href: "#reviews" },
                  { label: "Contact", href: "#contact" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-[#D4AF6A] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#D4AF6A] mb-4">
                Visit Us
              </h4>
              <div className="font-body text-xs text-[#FAF7F2]/75 space-y-1">
                {BUSINESS_ADDRESS_LINES.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#D4AF6A] mb-4">
                Contact
              </h4>
              <p className="font-body text-xs text-[#FAF7F2]/75 leading-relaxed">
                Phone, email, and social media links will be added once
                supplied and verified by Dkoran2 Event Planning.
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs text-[#FAF7F2]/70">
            <p>&copy; 2026 Dkoran2 Event Planning. All rights reserved.</p>
            <p className="font-heading italic text-base text-[#D4AF6A]">
              Every celebration tells a story. Let's make yours unforgettable.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;