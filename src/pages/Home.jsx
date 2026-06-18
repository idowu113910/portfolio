import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ham from "../assets/hamburger.png";
import closeIcon from "../assets/x-mark.png";
import emo from "../assets/emoji icon.png";
import Typewriter from "typewriter-effect";
import ShatterImage from "./ShatterImage";
import wa from "../assets/whatsapp.svg";
import link from "../assets/linkedin in.svg";
import git from "../assets/git git hub.svg";
import SelectedProjects from "../components/SelectedProjects";
import ScrollReveal from "scrollreveal";
import slash from "../assets/slash.png";
import box from "../assets/box 1.png";
import boxx from "../assets/box 2.png";
import backdrop from "../assets/backdrop.png";
import Selected from "../components/Selected";

const Home = () => {
  // Animation variants for navbar
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.35,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 16,
        duration: 0.9,
      },
    },
  };

  // Scroll-triggered animation variants (slide + fade from bottom)
  const scrollFadeVariants = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Staggered children variant
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Refs for scroll animations
  const heroRef = useRef(null);
  const socialRef = useRef(null);
  const backdropRef = useRef(null);
  const selectedProjectsRef = useRef(null);

  // Use Framer Motion's useInView hook
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const socialInView = useInView(socialRef, { once: true, amount: 0.3 });
  const backdropInView = useInView(backdropRef, { once: true, amount: 0.3 });
  const selectedInView = useInView(selectedProjectsRef, {
    once: true,
    amount: 0.2,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        });
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [open, setOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);

  const toggleMenu = () => {
    if (!open) {
      setScrollPosition(window.scrollY);
      setOpen(true);
    } else {
      setOpen(false);
      requestAnimationFrame(() => {
        window.scrollTo(0, scrollPosition);
      });
    }
  };

  const [showName, setShowName] = useState(true);

  useEffect(() => {
    const cycle = 4000;
    const id = setInterval(() => setShowName((s) => !s), cycle);
    return () => clearInterval(id);
  }, []);

  const [isBlurred, setIsBlurred] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsBlurred(window.scrollY > 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    ScrollReveal().reveal(".social", {
      duration: 1500,
      origin: "left",
      distance: "900px",
      delay: 100,
      easing: "ease-in-out",
      opacity: 0,
    });
  }, []);

  const scrollToCont = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setOpen(false);
    }
  };

  const scrollToAbout = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setOpen(false);
    }
  };

  const scrollToProjects = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setOpen(false);
    }
  };

  const aboutRef = useRef(null);

  return (
    <>
      <div className="lg:h-[5650px]">
        {/* NAVBAR - Mobile */}
        {/* NAVBAR - Mobile */}
        <div className="block md:hidden mt-8">
          <nav className="flex justify-center">
            <div
              className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-breathe transition-all duration-300 mt-3 w-[calc(100vw-32px)] max-w-[340px]`}
              style={{
                WebkitBackdropFilter: isBlurred ? "blur(8px)" : "none",
              }}
            >
              <div
                className={`flex justify-between items-center border shadow-black/40 rounded-[32px] h-[68px] p-[12px] w-full transition-colors duration-300 ${
                  isBlurred ? "backdrop-blur-md bg-black/30" : "bg-transparent"
                }`}
              >
                <div className="relative animate-slide-in-left">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpen((s) => !s);
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onFocus={(e) => {
                      e.preventDefault();
                    }}
                    aria-expanded={open}
                    aria-controls="top-dropdown"
                    className="w-8 h-8 flex items-center justify-center z-60 relative pointer-events-auto"
                    style={{ WebkitTapHighlightColor: "transparent" }}
                  >
                    <img
                      src={open ? closeIcon : ham}
                      alt={open ? "Close" : "Menu"}
                      className="w-6 h-6 select-none pointer-events-none"
                      draggable={false}
                    />
                  </button>

                  {open && (
                    <div
                      role="menu"
                      aria-label="Top navigation"
                      className="fixed top-24 left-4 right-4 text-white shadow-lg z-50 dropdown-slide"
                    >
                      <ul className="flex flex-col space-y-10 py-6 mt-10 px-4 text-[16px] font-extralight">
                        <li
                          onClick={() => scrollToProjects("projects")}
                          className="cursor-pointer hover:text-[#6741ED] transition float-down"
                        >
                          Projects
                        </li>
                        <li>
                          <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#6741ED] transition float-down"
                          >
                            Resume
                          </a>
                        </li>
                        <li
                          onClick={() => scrollToAbout("about")}
                          className="cursor-pointer hover:text-[#6741ED] transition float-down"
                        >
                          About
                        </li>
                        <li
                          onClick={() => scrollToCont("contact")}
                          className="cursor-pointer hover:text-[#6741ED] transition float-down"
                        >
                          Contact
                        </li>
                      </ul>
                    </div>
                  )}
                </div>

                <a
                  href="mailto:Idowu.daniel@outlook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <p className="bg-[#6741ED] rounded-[16px] pt-3 w-[110px] xs:w-[120px] h-[44px] text-center text-white text-[13px] xs:text-[14px] font-medium glow-button animate-slide-in-right whitespace-nowrap">
                    Let's work 💻
                  </p>
                </a>
              </div>
            </div>
          </nav>
        </div>

        {/* HERO SECTION with scroll animation */}
        <motion.div
          ref={heroRef}
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={scrollFadeVariants}
          className={`hero-slide-wrap hero relative ${
            visible ? "is-visible" : "not-visible"
          } flex flex-col justify-center items-center md:mt-28 mt-38 transition-all duration-300 ${
            open ? "blur-sm pointer-events-none" : ""
          }`}
        >
          <ShatterImage
            src={emo}
            rows={6}
            cols={6}
            intensity={1.1}
            duration={2500}
            autoplay={true}
          />
          <h4 className="font-bold text-[28px] sm:text-[34px] md:text-[72px] leading-[1.2] text-[#C1C1C147] mt-6 sm:mt-7 md:mt-9">
            Hello there,
          </h4>
          <div className="flex justify-center px-4 md:px-10 lg:pl-48 overflow-x-hidden">
            <h1 className="flex items-center flex-wrap md:flex-nowrap text-[26px] sm:text-[34px] md:text-[72px] leading-[1.1] font-semibold text-white">
              {/* I'M */}
              <span className="mr-2 md:mr-3 whitespace-nowrap">I&apos;m</span>

              {/* ANIMATED TEXT WRAPPER */}
              <span
                className="relative inline-block overflow-hidden"
                style={{ fontSize: "clamp(26px, 4vw, 72px)", lineHeight: 1.1 }}
              >
                {/* INVISIBLE SIZER — holds the wrapper open to the longest text */}
                <span
                  aria-hidden="true"
                  style={{
                    visibility: "hidden",
                    whiteSpace: "nowrap",
                    display: "block",
                  }}
                >
                  a&nbsp;Full-Stack&nbsp;Dev
                </span>

                {/* NAME */}
                <span
                  className={`absolute inset-0 flex items-center transition-transform duration-500 ${
                    showName
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-full opacity-0"
                  }`}
                  style={{ whiteSpace: "nowrap" }}
                >
                  Idowu&nbsp;Daniel
                </span>

                {/* ROLE */}
                <span
                  className={`absolute inset-0 flex items-center transition-transform duration-500 ${
                    showName
                      ? "translate-y-full opacity-0"
                      : "translate-y-0 opacity-100"
                  }`}
                  style={{ whiteSpace: "nowrap" }}
                >
                  a&nbsp;Full-Stack&nbsp;Dev
                </span>
              </span>
            </h1>
          </div>

          <div className="relative w-full max-w-[365px] md:max-w-[636px] px-4 md:px-0">
            <span
              aria-hidden="true"
              className="invisible block text-center font-thin text-[#C1C1C1] text-[14px] md:text-[18px] mt-2 whitespace-normal break-words"
            >
              I'm a full-stack developer who builds functional and efficient web
              applications using React, TailwindCSS, and JavaScript, focusing on
              clean code and practical solutions.
            </span>
            <div className="absolute inset-0 flex items-start justify-center pointer-events-none px-4 md:px-0">
              <div className="text-center font-thin text-[#C1C1C1] text-[14px] md:text-[18px] mt-2 w-full break-words">
                <Typewriter
                  onInit={(typewriter) => {
                    typewriter
                      .typeString(
                        "I'm a full-stack developer who builds functional and efficient web applications using React, TailwindCSS, and JavaScript, focusing on clean code and practical solutions.",
                      )
                      .start();
                  }}
                  options={{
                    delay: 40,
                    cursor: "|",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="md:block hidden">
            <img
              src={box}
              alt=""
              className="absolute right-[790px] bottom-[120px]"
            />
            <img
              src={boxx}
              alt=""
              className="absolute left-[760px] top-[230px]"
            />
          </div>
        </motion.div>

        {/* SOCIAL ICONS with scroll animation */}
        <motion.div
          ref={socialRef}
          initial="hidden"
          animate={socialInView ? "visible" : "hidden"}
          variants={scrollFadeVariants}
          className="relative social md:mx-auto md:mt-6"
        >
          <div
            className={`absolute left-1/2 transform -translate-x-1/2 top-40 md:top-[-15px] flex gap-8 cursor-pointer 
      ${
        open
          ? "opacity-0 pointer-events-none"
          : "opacity-100 pointer-events-auto"
      } z-20`}
          >
            <a
              href="https://wa.me/2349121801655"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={wa}
                alt="WhatsApp"
                className="w-[19.75px] md:w-[24px] h-[19.84px] md:h-[24px]"
              />
            </a>

            <a
              href="http://linkedin.com/in/idowu-daniel-144a17363"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={link}
                alt="LinkedIn"
                className="w-[19.75px] md:w-[24px] h-[19.84px] md:h-[24px]"
              />
            </a>

            <a
              href="https://github.com/idowu113910"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={git} alt="GitHub" className="md:w-[24px] md:h-[24px]" />
              t
            </a>
          </div>

          {/* spacer — keep it, but prevent it blocking clicks */}
          <div className="h-[14rem] pointer-events-none" />
        </motion.div>

        {/* BACKDROP and SELECTED PROJECTS with scroll animation */}
        <div
          className={`transition-all duration-300 ${
            open ? "blur-sm pointer-events-none" : ""
          }`}
        >
          <motion.div
            ref={backdropRef}
            initial="hidden"
            animate={backdropInView ? "visible" : "hidden"}
            variants={scrollFadeVariants}
            className="relative md:bottom-89 md:w-[664px] md:left-1/2 md:-translate-x-1/2 flex justify-center items-end"
          >
            <img src={backdrop} alt="" />
            <div />
          </motion.div>

          <motion.div
            initial="hidden"
            animate={backdropInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="md:relative bottom-70 right-90"
          >
            <motion.h6
              variants={scrollFadeVariants}
              className="flex justify-center md:justify-start text-white font-light text-[28px] md:text-[48px] text-center md:text-left mt-12 md:mt-8"
            >
              Selected Projects
            </motion.h6>
            <motion.p
              variants={scrollFadeVariants}
              className="md:block hidden text-gray-400 text-[18px] pl-1"
            >
              Crafted with attention to detail
            </motion.p>
          </motion.div>

          <motion.div
            ref={selectedProjectsRef}
            initial="hidden"
            animate={selectedInView ? "visible" : "hidden"}
            variants={scrollFadeVariants}
          ></motion.div>
          <Selected />

          <SelectedProjects />
        </div>
      </div>
    </>
  );
};

export default Home;
