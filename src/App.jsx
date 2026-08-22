import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import Lenis from "lenis";

import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiChevronDown,
  FiCode,
  FiCloud,
  FiDatabase,
  FiGlobe,
  FiMail,
  FiMenu,
  FiPhone,
  FiSettings,
  FiSmartphone,
  FiX,
} from "react-icons/fi";

import {
  FaInstagram,
  FaWhatsapp,
  FaReact,
  FaNodeJs,
  FaCss3,
  FaJava,
} from "react-icons/fa";
import {
  SiMongodb,
  SiJavascript,
  SiExpress,
  SiThreedotjs,
  SiFramer,
  SiGsap,
  SiNextdotjs,
  SiBootstrap,
  SiSass,
  SiTailwindcss,
  SiFirebase,
  SiMysql,
  SiPostgresql,
  SiC,
  SiCplusplus,
  SiPython,
  SiFigma,
} from "react-icons/si";
/* =====================================================
   GTECH SOLUTIONS
   ===================================================== */

const WHATSAPP_NUMBER = "7498374414";
const PHONE_NUMBER = "7498374414";
const EMAIL = "gauravwebcode@gmail.com";
const INSTAGRAM = "https://instagram.com/gaurav_t_e_k_u_d_e";

/* =====================================================
   SERVICES
   ===================================================== */

const services = [
  {
    number: "01",
    icon: FiCode,
    title: "Software Development",
    description:
      "Custom software solutions designed around your business workflow, requirements and long-term goals.",
  },
  {
    number: "02",
    icon: FiSmartphone,
    title: "Mobile App Development",
    description:
      "Modern mobile applications for businesses, startups, ecommerce platforms and on-demand services.",
  },
  {
    number: "03",
    icon: FiGlobe,
    title: "Web Development",
    description:
      "Fast, responsive and professional websites that help your business build credibility and generate leads.",
  },
  {
    number: "04",
    icon: FiCloud,
    title: "Cloud Solutions",
    description:
      "Reliable cloud-based solutions, deployment assistance and scalable infrastructure for growing businesses.",
  },
  {
    number: "05",
    icon: FiSettings,
    title: "Digital Solutions",
    description:
      "Practical digital products that simplify business processes and improve customer experiences.",
  },
  {
    number: "06",
    icon: FiSettings,
    title: "IT Support & Maintenance",
    description:
      "Ongoing technical support, maintenance, troubleshooting and improvements to keep your systems running.",
  },
];

/* =====================================================
   PROJECT TYPES
   ===================================================== */

const projectTypes = [
  "Food delivery",
  "Grocery delivery",
  "Ecommerce / online store",
  "On-demand services",
  "Taxi / ride booking",
  "Pharmacy / medicine delivery",
  "Marketplace / multi-vendor",
  "Booking / appointments",
  "Learning / EdTech",
  "Real estate / property",
  "Business / company website",
  "Custom admin panel",
  "Other / custom idea",
];

/* =====================================================
   PROCESS
   ===================================================== */

const process = [
  {
    number: "01",
    title: "Share your idea",
    description:
      "Tell us what you want to build, your goals and the problem you want to solve.",
  },
  {
    number: "02",
    title: "Plan the solution",
    description:
      "We understand your requirements and recommend the right technology and approach.",
  },
  {
    number: "03",
    title: "Build & refine",
    description:
      "Your product is developed with regular communication and feedback throughout the process.",
  },
  {
    number: "04",
    title: "Launch & support",
    description:
      "We help you launch your project and provide support for future improvements.",
  },
];

/* =====================================================
   FAQ
   ===================================================== */

const faqs = [
  {
    question: "What kind of projects does GTech Solutions build?",
    answer:
      "We build business websites, ecommerce platforms, mobile applications, custom software, admin panels, delivery applications and other digital solutions.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Yes. We work with startups and growing businesses to turn ideas into practical MVPs and scalable digital products.",
  },
  {
    question: "Can you build both a website and mobile app?",
    answer:
      "Yes. We can build a website, mobile application, admin panel or a complete digital ecosystem depending on your requirements.",
  },
  {
    question: "How can I get a quote?",
    answer:
      "Use the project enquiry form on this website or contact Gaurav directly through WhatsApp or phone. Share your requirements and we can discuss the project.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. GTech Solutions provides technical support, maintenance, troubleshooting and improvements after launch.",
  },
];

/* =====================================================
   ANIMATION
   ===================================================== */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/* =====================================================
   APP
   ===================================================== */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    requirement: "",
    projectType: "",
    details: "",
  });

  /* ===================================================
     LENIS
     =================================================== */

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let animationFrame;

    const raf = (time) => {
      lenis.raf(time);
      animationFrame = requestAnimationFrame(raf);
    };

    animationFrame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrame);
      lenis.destroy();
    };
  }, []);

  /* ===================================================
     MOBILE MENU
     =================================================== */

  const closeMenu = () => {
    setMenuOpen(false);
  };

  /* ===================================================
     FORM
     =================================================== */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Gaurav,

I would like to discuss a project with GTech Solutions.

Name: ${formData.name}

Mobile / WhatsApp: ${formData.mobile}

Requirement: ${formData.requirement || "Not specified"}

Project Type: ${formData.projectType || "Not specified"}

Project Details:

${formData.details || "Not provided"}

I found GTech Solutions through the website.
`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050705] text-white">
      {/* =================================================
          AMBIENT BACKGROUND
      ================================================= */}

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute left-[-15%] top-[5%] h-125 w-125 rounded-full bg-lime-400/[0.035] blur-[140px]" />

        <div className="absolute right-[-15%] top-[30%] h-150 w-150 rounded-full bg-emerald-400/2.5 blur-[160px]" />

        <div className="absolute bottom-[-15%] left-[20%] h-125 w-125 rounded-full bg-lime-300/2 blur-[150px]" />
      </div>

      {/* =================================================
          NAVBAR
      ================================================= */}

      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/6 bg-[#050705]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-19.5 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-10">
          {/* LOGO */}

          <a href="#home" onClick={closeMenu} className="group">
            <div className="flex items-baseline">
              <span className="text-2xl font-black tracking-tight">GTECH</span>

              <span className="ml-1 text-2xl font-light text-lime-300">
                SOLUTIONS
              </span>
            </div>

            <p className="text-[8px] font-semibold tracking-[0.28em] text-white/30">
              PVT LTD
            </p>
          </a>

          {/* DESKTOP NAV */}

          <nav className="hidden items-center gap-8 lg:flex">
            {["Home", "About", "Services", "Work", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="group relative text-sm font-medium text-white/60 transition hover:text-white"
              >
                {item}

                <span className="absolute -bottom-2 left-0 h-px w-0 bg-lime-300 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* DESKTOP CTA */}

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hi GTech Solutions, I would like to discuss a project.",
            )}`}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-lime-300 px-5 py-3 text-sm font-bold text-[#050705]! shadow-lg shadow-lime-300/10 transition hover:scale-105 hover:bg-lime-200 sm:flex"
          >
            <FaWhatsapp className="shrink-0 text-lg text-[#050705]!" />

            <span className="whitespace-nowrap text-[#050705]!">
              Get Free Quote
            </span>

            <FiArrowUpRight className="shrink-0 text-[#050705]!" />
          </a>

          {/* MOBILE */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full border border-white/10 p-3 lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
          </button>
        </div>

        {/* MOBILE MENU */}

        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            className="border-t border-white/6 bg-[#050705] lg:hidden"
          >
            <nav className="flex flex-col px-5 py-5 sm:px-6">
              {["Home", "About", "Services", "Work", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={closeMenu}
                  className="border-b border-white/6 py-4 text-lg"
                >
                  {item}
                </a>
              ))}

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hi GTech Solutions, I would like to discuss a project.",
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-lime-300 px-5 py-4 font-bold text-[#050705]! shadow-lg shadow-lime-300/10"
              >
                <FaWhatsapp className="shrink-0 text-[#050705]!" />

                <span className="whitespace-nowrap text-[#050705]!">
                  Get Free Quote
                </span>
              </a>
            </nav>
          </motion.div>
        )}
      </header>

      {/* =================================================
          HERO
      ================================================= */}

      <section
        id="home"
        className="relative z-10 flex min-h-screen items-center px-5 pb-20 pt-32 sm:px-6 lg:px-10"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* HERO CONTENT */}

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.div
              variants={fadeUp}
              className="mb-7 inline-flex flex-wrap items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/5 px-4 py-2 text-xs font-medium text-white/70 sm:text-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-300" />
              Software • Apps • Websites • Digital Solutions
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="max-w-6xl text-[clamp(3.4rem,8vw,7.7rem)] font-black leading-[0.85] tracking-[-0.07em]"
            >
              We code
              <br />
              <span className="text-lime-300">your future.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-2xl text-lg leading-8 text-white/50 sm:text-xl"
            >
              GTech Solutions builds software, mobile apps, websites and digital
              solutions that help businesses turn ideas into real impact.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 inline-flex max-w-full flex-wrap items-center gap-3 rounded-2xl border border-lime-300/20 bg-lime-300/6 px-4 py-3"
            >
              <span className="rounded-lg bg-lime-300 px-3 py-1.5 text-xs font-black text-black">
                50% OFF
              </span>

              <span className="text-sm font-medium text-white/80">
                Website development offer
              </span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hi GTech Solutions, I am interested in your website development offer.",
                )}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-center gap-3 rounded-full bg-lime-300 px-7 py-4 font-bold text-[#050705]! transition hover:scale-[1.03] hover:bg-lime-200"
              >
                <FaWhatsapp className="text-xl text-[#050705]!" />

                <span className="text-[#050705]!">Get Free Quote</span>

                <FiArrowUpRight className="text-[#050705]! transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="group flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 font-semibold transition hover:border-lime-300/40 hover:bg-white/4"
              >
                Start a Project
                <FiArrowRight className="transition group-hover:translate-x-1" />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <div>
                <p className="text-sm font-bold">Gaurav Tekude</p>

                <p className="mt-1 text-xs text-white/35">
                  Founder & Software Developer
                </p>
              </div>

              <div className="h-8 w-px bg-white/10" />

              <div>
                <p className="text-sm font-bold">5+ Years</p>

                <p className="mt-1 text-xs text-white/35">Experience</p>
              </div>
            </motion.div>
          </motion.div>

          {/* HERO VISUAL */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.85,
              rotate: 3,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            transition={{
              duration: 1.2,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-132.5"
          >
            <div className="absolute -inset-10 rounded-[4rem] bg-lime-300/6 blur-3xl" />

            <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-[#101310] p-3 shadow-2xl">
              <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-linear-to-br from-lime-300/20 via-emerald-500/10 to-transparent">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-lime-300/10" />

                <div className="absolute right-5 top-20 h-40 w-40 rounded-full border border-lime-300/10" />

                <div className="flex h-full flex-col justify-between p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black tracking-[0.3em] text-lime-300">
                      GTECH
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10">
                      <FiArrowUpRight className="text-lime-300" />
                    </span>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/30">
                      Smart solutions
                    </p>

                    <h2 className="mt-5 text-5xl font-black leading-[0.9] tracking-tight sm:text-6xl">
                      Smart
                      <br />
                      solutions.
                      <br />
                      <span className="text-lime-300">Real impact.</span>
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur">
                      <p className="text-2xl font-black">5+</p>

                      <p className="mt-1 text-xs text-white/35">
                        Years experience
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur">
                      <p className="text-2xl font-black">50%</p>

                      <p className="mt-1 text-xs text-white/35">
                        Website offer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-5 rounded-2xl border border-white/10 bg-[#111411]/90 px-5 py-4 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300 text-black">
                  <FiCheck />
                </div>

                <div>
                  <p className="text-sm font-bold">Real solutions</p>

                  <p className="text-xs text-white/35">
                    Built for your business
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/25 md:flex"
        >
          Scroll
          <FiArrowDown />
        </motion.a>
      </section>

      {/* =================================================
          ABOUT / FOUNDER
      ================================================= */}

      <section
        id="about"
        className="relative z-10 px-5 py-32 sm:px-6 lg:px-10 lg:py-44"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300"
            >
              About GTech
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mt-5 max-w-6xl text-4xl font-black leading-none tracking-tight sm:text-6xl lg:text-7xl"
            >
              Smart technology.
              <br />
              <span className="text-white/25">Real business impact.</span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mt-16 grid gap-12 lg:grid-cols-[1fr_0.7fr]"
            >
              <div>
                <p className="text-xl leading-9 text-white/50">
                  GTech Solutions Pvt Ltd is a software and digital solutions
                  company founded by{" "}
                  <span className="font-semibold text-white">
                    Gaurav Tekude
                  </span>
                  , Founder & Software Developer.
                </p>

                <p className="mt-7 text-xl leading-9 text-white/50">
                  We help businesses, startups and entrepreneurs build practical
                  digital products — from websites and ecommerce platforms to
                  mobile applications, custom software and cloud solutions.
                </p>
              </div>

              <div className="rounded-4xl border border-white/10 bg-white/2.5 p-7">
                <p className="text-xs uppercase tracking-[0.25em] text-white/30">
                  Founder
                </p>

                <h3 className="mt-4 text-3xl font-black">Gaurav Tekude</h3>

                <p className="mt-2 text-lime-300">
                  Founder & Software Developer
                </p>

                <div className="mt-8 space-y-4 text-sm text-white/45">
                  <div className="flex items-center gap-3">
                    <FiPhone className="text-lime-300" />
                    +91 74983 74414
                  </div>

                  <div className="flex items-start gap-3">
                    <FiGlobe className="mt-0.5 shrink-0 text-lime-300" />

                    <span>
                      Sangamaner, Maharashtra
                      <br />
                      411001
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <FiGlobe className="mt-0.5 shrink-0 text-lime-300" />

                    <span>
                      Near Rajpal Market,
                      <br />
                      Sangamaner, Maharashtra
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================
          SERVICES
      ================================================= */}

      <section
        id="services"
        className="relative z-10 px-5 py-32 sm:px-6 lg:px-10 lg:py-44"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
            >
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300">
                  What we do
                </p>

                <h2 className="mt-5 text-5xl font-black tracking-tight sm:text-7xl">
                  Services
                </h2>
              </div>

              <p className="max-w-md text-white/40">
                From software development to IT support, GTech Solutions
                provides practical technology services for modern businesses.
              </p>
            </motion.div>

            <motion.div
              variants={stagger}
              className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <motion.article
                    key={service.number}
                    variants={fadeUp}
                    whileHover={{
                      y: -8,
                    }}
                    className="group relative overflow-hidden rounded-4xl border border-white/10 bg-white/2.5 p-7 transition duration-500 hover:border-lime-300/30 hover:bg-lime-300/[0.035] sm:p-9"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-300/10 text-2xl text-lime-300 transition duration-500 group-hover:bg-lime-300 group-hover:text-black">
                        <Icon />
                      </div>

                      <span className="text-sm font-bold text-white/20">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-16 text-2xl font-bold">
                      {service.title}
                    </h3>

                    <p className="mt-4 leading-7 text-white/40">
                      {service.description}
                    </p>

                    <div className="mt-8 flex items-center gap-2 text-sm font-bold text-lime-300">
                      Learn more
                      <FiArrowUpRight className="transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>

                    <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-lime-300/3 blur-3xl transition duration-500 group-hover:bg-lime-300/12" />
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================
          BRAND VALUES
      ================================================= */}

      <section className="relative z-10 overflow-hidden border-y border-white/6 py-28">
        <motion.div
          initial={{
            x: "8%",
          }}
          whileInView={{
            x: "-8%",
          }}
          viewport={{
            once: false,
          }}
          transition={{
            duration: 1.5,
          }}
          className="whitespace-nowrap"
        >
          <span className="text-[clamp(4rem,12vw,11rem)] font-black uppercase leading-none tracking-[-0.07em] text-white/4">
            QUALITY • INNOVATION • TRUST • GROWTH •
          </span>
        </motion.div>

        <div className="mx-auto -mt-12 max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="grid gap-4 md:grid-cols-4">
            {["QUALITY", "INNOVATION", "TRUST", "GROWTH"].map(
              (value, index) => (
                <motion.div
                  key={value}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  className="border-l border-lime-300/30 pl-5"
                >
                  <span className="text-xs text-white/25">0{index + 1}</span>

                  <h3 className="mt-3 text-xl font-black">{value}</h3>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* =================================================
          EXPERIENCE / OFFER
      ================================================= */}

      <section className="relative z-10 px-5 py-32 sm:px-6 lg:px-10 lg:py-44">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            variants={stagger}
            className="grid gap-10 lg:grid-cols-[1fr_0.8fr]"
          >
            <div>
              <motion.p
                variants={fadeUp}
                className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300"
              >
                Experience
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="mt-5 text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl"
              >
                We code
                <br />
                <span className="text-lime-300">your future.</span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-8 max-w-2xl text-xl leading-8 text-white/45"
              >
                5 years experience building ecommerce platforms, delivery
                applications and startup solutions with affordable freelancer
                pricing.
              </motion.p>
            </div>

            <motion.div
              variants={fadeUp}
              className="relative overflow-hidden rounded-4xl border border-lime-300/20 bg-lime-300 p-8 text-black sm:p-10"
            >
              <div className="relative z-10">
                <span className="rounded-full bg-black px-4 py-2 text-xs font-black text-white">
                  LIMITED OFFER
                </span>

                <h3 className="mt-8 text-6xl font-black tracking-tight">50%</h3>

                <p className="mt-2 text-2xl font-bold">OFF</p>

                <p className="mt-5 max-w-sm text-black/60">
                  Website development for a limited time.
                </p>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Hi GTech Solutions, I want to know more about the 50% website development offer.",
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-6 py-4 font-bold text-white! transition hover:scale-105"
                >
                  Claim Offer
                  <FiArrowUpRight />
                </a>
              </div>

              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full border-50 border-black/4" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================
    TECHNOLOGY / SKILLS
================================================= */}

      <section className="border-y border-white/6 px-5 py-24 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300">
                Skills & Technology
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Modern technology.
                <br />
                <span className="text-white/25">
                  Powerful digital solutions.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl leading-7 text-white/40">
                Technologies and tools I use to design, develop and deliver
                modern websites, applications, software and digital products.
              </p>
            </motion.div>

            {/* FRONTEND & ANIMATION */}

            <motion.div variants={fadeUp} className="mt-12">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-white/30">
                Frontend & Animation
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  {
                    icon: FaReact,
                    name: "React",
                  },
                  {
                    icon: SiJavascript,
                    name: "JavaScript",
                  },

                  {
                    icon: FiCode,
                    name: "Three.js",
                  },
                  {
                    icon: FiCode,
                    name: "Framer Motion",
                  },
                  {
                    icon: FiCode,
                    name: "GSAP",
                  },
                  {
                    icon: FiCode,
                    name: "Next.js",
                  },

                  {
                    icon: FiCode,
                    name: "UI/UX",
                  },
                  {
                    icon: FiCode,
                    name: "Figma",
                  },
                  {
                    icon: FiCode,
                    name: "Antigravity",
                  },
                  {
                    icon: FiCode,
                    name: "Stitch",
                  },
                  {
                    icon: FiCode,
                    name: "ChatGPT",
                  },
                  {
                    icon: FiCode,
                    name: "Claude",
                  },

                  {
                    icon: FiCode,
                    name: "Emergent",
                  },
                  {
                    icon: FiCode,
                    name: "Whisper",
                  },
                  {
                    icon: FiCode,
                    name: "Flow",
                  },
                ].map((technology) => {
                  const Icon = technology.icon;

                  return (
                    <div
                      key={technology.name}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/2.5 px-4 py-2.5 text-sm text-white/60 transition hover:border-lime-300/30 hover:bg-lime-300/5 hover:text-white"
                    >
                      <Icon className="text-lg text-lime-300" />
                      {technology.name}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* CSS & UI */}

            <motion.div variants={fadeUp} className="mt-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-white/30">
                CSS & UI
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  {
                    icon: SiBootstrap,
                    name: "Bootstrap",
                  },
                  {
                    icon: FaCss3,
                    name: "CSS3",
                  },
                  {
                    icon: SiSass,
                    name: "SCSS / SASS",
                  },
                  {
                    icon: SiTailwindcss,
                    name: "Tailwind CSS",
                  },
                  {
                    icon: SiFigma,
                    name: "UI/UX & Figma",
                  },
                ].map((technology) => {
                  const Icon = technology.icon;

                  return (
                    <div
                      key={technology.name}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/2.5 px-4 py-2.5 text-sm text-white/60 transition hover:border-lime-300/30 hover:bg-lime-300/5 hover:text-white"
                    >
                      <Icon className="text-lg text-lime-300" />
                      {technology.name}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* BACKEND & DATABASE */}

            <motion.div variants={fadeUp} className="mt-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-white/30">
                Backend & Database
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  {
                    icon: FaNodeJs,
                    name: "Node.js",
                  },
                  {
                    icon: SiExpress,
                    name: "Express.js",
                  },
                  {
                    icon: SiMongodb,
                    name: "MongoDB",
                  },
                  {
                    icon: SiMysql,
                    name: "MySQL",
                  },
                  {
                    icon: SiPostgresql,
                    name: "PostgreSQL",
                  },
                  {
                    icon: SiFirebase,
                    name: "Firebase",
                  },
                  {
                    icon: SiPostgresql,
                    name: "Neon DB",
                  },
                ].map((technology) => {
                  const Icon = technology.icon;

                  return (
                    <div
                      key={technology.name}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/2.5 px-4 py-2.5 text-sm text-white/60 transition hover:border-lime-300/30 hover:bg-lime-300/5 hover:text-white"
                    >
                      <Icon className="text-lg text-lime-300" />
                      {technology.name}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* PROGRAMMING LANGUAGES */}

            <motion.div variants={fadeUp} className="mt-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-white/30">
                Programming & Computer Science
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  {
                    icon: SiC,
                    name: "C",
                  },
                  {
                    icon: SiCplusplus,
                    name: "C++",
                  },
                  {
                    icon: FaJava,
                    name: "Java",
                  },
                  {
                    icon: SiPython,
                    name: "Python",
                  },
                  {
                    icon: FiSettings,
                    name: "Eclipse IDE",
                  },
                  {
                    icon: FiCode,
                    name: "Spring Boot",
                  },
                  {
                    icon: FiCode,
                    name: "Data Structures & Algorithms",
                  },
                ].map((technology) => {
                  const Icon = technology.icon;

                  return (
                    <div
                      key={technology.name}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/2.5 px-4 py-2.5 text-sm text-white/60 transition hover:border-lime-300/30 hover:bg-lime-300/5 hover:text-white"
                    >
                      <Icon className="text-lg text-lime-300" />
                      {technology.name}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================
          PROCESS
      ================================================= */}

      <section className="relative z-10 px-5 py-32 sm:px-6 lg:px-10 lg:py-44">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300"
            >
              How we work
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-5xl font-black tracking-tight sm:text-7xl"
            >
              From idea
              <br />
              <span className="text-white/25">to launch.</span>
            </motion.h2>

            <motion.div
              variants={stagger}
              className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4"
            >
              {process.map((item) => (
                <motion.div
                  key={item.number}
                  variants={fadeUp}
                  className="rounded-[1.75rem] border border-white/10 bg-white/2.5 p-7 transition duration-500 hover:-translate-y-2 hover:border-lime-300/30"
                >
                  <span className="text-xl font-black text-lime-300">
                    {item.number}
                  </span>

                  <h3 className="mt-12 text-xl font-bold">{item.title}</h3>

                  <p className="mt-4 leading-7 text-white/40">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================
          WHAT YOU GET
      ================================================= */}

      <section className="relative z-10 px-5 py-20 sm:px-6 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300"
            >
              What you get
            </motion.p>

            <motion.div
              variants={stagger}
              className="mt-10 grid gap-4 md:grid-cols-3"
            >
              {[
                {
                  title: "BUILD",
                  items: [
                    "Mobile friendly design",
                    "Admin panel to edit content",
                    "Full project handover",
                  ],
                },
                {
                  title: "TRAFFIC",
                  items: [
                    "Google tracking setup",
                    "WhatsApp / call buttons",
                    "Lead tracking",
                  ],
                },
                {
                  title: "SUPPORT",
                  items: [
                    "SSL basics",
                    "Hosting details",
                    "1 year bug support",
                  ],
                },
              ].map((card) => (
                <motion.div
                  key={card.title}
                  variants={fadeUp}
                  className="rounded-[1.75rem] border border-white/10 bg-white/2.5 p-8"
                >
                  <h3 className="text-2xl font-black">
                    <span className="mr-2 text-lime-300">✓</span>

                    {card.title}
                  </h3>

                  <ul className="mt-8 space-y-4">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-white/50"
                      >
                        <FiCheck className="shrink-0 text-lime-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================
          PROJECT FORM
      ================================================= */}

      <section
        id="contact"
        className="relative z-10 px-5 py-32 sm:px-6 lg:px-10 lg:py-44"
      >
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.1,
            }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300"
            >
              Start a project
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-5xl font-black tracking-tight sm:text-7xl"
            >
              Tell me what
              <br />
              <span className="text-white/25">you want to build.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-lg leading-8 text-white/40"
            >
              Pick what you need, choose the project type and share a short
              note. Your enquiry will open directly in WhatsApp — no backend
              required.
            </motion.p>

            <motion.form
              variants={fadeUp}
              onSubmit={handleSubmit}
              className="mt-12 space-y-5"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-white/60">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-white/10 bg-white/2.5 px-5 py-4 text-white outline-none transition placeholder:text-white/20 focus:border-lime-300/40"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-white/60">
                    Mobile / WhatsApp
                  </label>

                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-2xl border border-white/10 bg-white/2.5 px-5 py-4 text-white outline-none transition placeholder:text-white/20 focus:border-lime-300/40"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/60">
                  What do you need?
                </label>

                <select
                  name="requirement"
                  value={formData.requirement}
                  onChange={handleChange}
                  required
                  className="w-full appearance-none rounded-2xl border border-white/10 bg-[#101310] px-5 py-4 text-white outline-none transition focus:border-lime-300/40"
                >
                  <option value="">Select one</option>
                  <option value="Website only">Website only</option>
                  <option value="Mobile App only">Mobile App only</option>
                  <option value="Both website and app">
                    Both website and app
                  </option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/60">
                  What kind of project?
                </label>

                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="w-full appearance-none rounded-2xl border border-white/10 bg-[#101310] px-5 py-4 text-white outline-none transition focus:border-lime-300/40"
                >
                  <option value="">Select project type</option>

                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white/60">
                  Tell me a bit more
                </label>

                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tell me about your idea, features, budget or anything else..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-white/2.5 px-5 py-4 text-white outline-none transition placeholder:text-white/20 focus:border-lime-300/40"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-lime-300 px-7 py-5 font-black text-[#050705]! transition duration-300 hover:scale-[1.01] hover:bg-lime-200"
              >
                <FaWhatsapp className="text-xl text-[#050705]!" />

                <span className="text-[#050705]!">Send My Project Idea</span>

                <FiArrowUpRight className="text-[#050705]! transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>
            </motion.form>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col items-center justify-center gap-4 text-center sm:flex-row"
            >
              <span className="text-sm text-white/30">Or contact directly</span>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm font-bold text-lime-300"
              >
                <FaWhatsapp />
                WhatsApp
              </a>

              <span className="hidden text-white/20 sm:block">•</span>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-2 text-sm font-bold text-lime-300"
              >
                <FiPhone />
                +91 74983 74414
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================
          FAQ
      ================================================= */}

      <section id="faq" className="px-5 py-20 sm:px-6 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300"
            >
              FAQ
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-5xl font-black sm:text-7xl"
            >
              Questions?
            </motion.h2>

            <motion.div variants={stagger} className="mt-12 space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <motion.div
                    key={faq.question}
                    variants={fadeUp}
                    className={`overflow-hidden rounded-2xl border transition duration-500 ${
                      isOpen
                        ? "border-lime-300/30 bg-lime-300/[0.035]"
                        : "border-white/10 bg-white/2"
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-5 p-6 text-left"
                    >
                      <span className="font-semibold sm:text-lg">
                        {faq.question}
                      </span>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                          isOpen
                            ? "rotate-180 bg-lime-300 text-black"
                            : "bg-white/5 text-white/50"
                        }`}
                      >
                        <FiChevronDown />
                      </span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 leading-7 text-white/40">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================================================
          FINAL CTA
      ================================================= */}

      <section id="cta" className="px-5 pb-20 pt-20 sm:px-6 lg:px-10 lg:pb-32">
        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.9,
          }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-lime-300 p-8 text-black sm:p-12 lg:p-20"
        >
          <div className="relative z-10 max-w-5xl">
            <p className="text-sm font-black uppercase tracking-[0.3em]">
              GTech Solutions Pvt Ltd
            </p>

            <h2 className="mt-6 text-5xl font-black leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
              Let's build
              <br />
              something
              <br />
              <span className="text-black/50">great together.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-black/60">
              Have an idea for a website, app, ecommerce platform or custom
              software? Let's talk.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hi GTech Solutions, I would like to discuss a project.",
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-black px-7 py-4 font-bold text-white! transition hover:scale-[1.03]"
              >
                <FaWhatsapp className="text-xl" />
                WhatsApp
                <FiArrowUpRight />
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center justify-center gap-2 rounded-full border border-black/20 px-7 py-4 font-bold transition hover:bg-black/5"
              >
                <FiPhone />
                Call +91 74983 74414
              </a>
            </div>
          </div>

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-70 border-black/4" />

          <div className="absolute -bottom-40 -right-10 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
        </motion.div>
      </section>

      {/* =================================================
          UPDATED RESPONSIVE FOOTER
      ================================================= */}

      <footer className="border-t border-white/6 px-5 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.4fr_1fr_auto] lg:items-center">
          {/* BRAND */}

          <div className="min-w-0">
            <a href="#home" className="inline-block">
              <div className="flex flex-wrap items-baseline">
                <span className="text-2xl font-black tracking-tight">
                  GTECH
                </span>

                <span className="ml-1 text-2xl font-light text-lime-300">
                  SOLUTIONS
                </span>
              </div>
            </a>

            <p className="mt-2 text-sm text-white/30">
              Smart solutions. Real impact.
            </p>

            <p className="mt-1 text-xs text-white/20">
              PVT LTD • Sangamner, Maharashtra
            </p>
          </div>

          {/* CTA BUTTONS */}

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-center">
            {/* WhatsApp */}

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hi GTech Solutions, I would like to discuss a project.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-lime-300/30 bg-lime-300 px-5 py-3 text-sm font-bold text-[#050705]! shadow-lg shadow-lime-300/10 transition hover:scale-[1.03] hover:bg-lime-200 sm:w-auto"
            >
              <FaWhatsapp className="shrink-0 text-lg text-[#050705]!" />

              <span className="whitespace-nowrap text-[#050705]!">
                WhatsApp
              </span>
            </a>

            {/* Get Free Quote */}

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hi GTech Solutions, I would like to get a free quote for my project.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-lime-300 px-5 py-3 text-sm font-bold text-[#050705]! shadow-lg shadow-lime-300/10 transition hover:scale-[1.03] hover:bg-lime-200 sm:w-auto"
            >
              <span className="whitespace-nowrap text-[#050705]!">
                Get Free Quote
              </span>

              <FiArrowUpRight className="shrink-0 text-[#050705]!" />
            </a>
          </div>

          {/* SOCIAL / CONTACT */}

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            {/* Instagram */}

            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-lime-300/30 hover:text-lime-300"
              aria-label="Instagram"
            >
              <FaInstagram size={18} />
            </a>

            {/* Email */}

            <a
              href={`mailto:${EMAIL}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-lime-300/30 hover:text-lime-300"
              aria-label="Email"
            >
              <FiMail size={18} />
            </a>

            {/* Call */}

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-lime-300/30 hover:text-lime-300"
              aria-label="Call"
            >
              <FiPhone size={18} />
            </a>
          </div>

          {/* COPYRIGHT */}

          <div className="border-t border-white/6 pt-5 lg:col-span-3 lg:flex lg:items-center lg:justify-between">
            <p className="text-xs leading-5 text-white/25">
              © {new Date().getFullYear()} GTech Solutions Pvt Ltd
            </p>

            <div className="mt-2 flex flex-wrap gap-4 text-xs text-white/20 lg:mt-0">
              <span>Software</span>
              <span>•</span>
              <span>Websites</span>
              <span>•</span>
              <span>Mobile Apps</span>
              <span>•</span>
              <span>Digital Solutions</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
