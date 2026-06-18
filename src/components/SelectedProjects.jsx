// ============================================
// SelectedProjects.jsx with Scroll Animations
// ============================================

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimation,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import head1 from "../assets/project head img 1.png";
import pro from "../assets/project img.png";
import git from "../assets/git git hub.svg";
import head2 from "../assets/Admin Booking.png";
import tidoy from "../assets/Tidoy img.jpeg";
import task from "../assets/task manager.png";
import head3 from "../assets/projects img 3.png";
import head4 from "../assets/projects img 4.png";
import head5 from "../assets/projects img 5.png";
import head6 from "../assets/project img 6.png";
import broken from "../assets/broken img.png";
import stack from "../assets/Tech Stack.png";
import laptop from "../assets/laptop.png";
import arr from "../assets/mdi_arrow-top-right.svg";
import wa from "../assets/whatsapp.svg";
import link from "../assets/linkedin in.svg";
import gsap from "gsap";
import react from "../assets/svg react.svg";
import query from "../assets/svg query.svg"; 
import node from "../assets/svg node svg.svg";
import typescript from "../assets/svg TS.svg";
import saas from "../assets/svg sass.svg";
import framer from "../assets/svg motion.svg";
import express from "../assets/svg express.svg";
import javaScript from "../assets/svg javascript.svg";
import redux from "../assets/svg redux.svg";
import mongo from "../assets/svg mongo svg.svg";
import git2 from "../assets/svg git svg.svg";
import styled from "../assets/svg styled components.svg";
import tailwind from "../assets/svg tailwind.svg";
import next from "../assets/svg next.svg";
import supabase from "../assets/svg supabase.svg";
import laptop2 from "../assets/laptop3.png";
import tail from "../assets/tailwindCSS.png";
import glogo from "../assets/gsap logo.png";
import ShatteredImage from "../pages/ShatterImage";
import KineticText from "./KineticText";
import BreakingText from "./BreakingText";
import linkShare from "../assets/devlinks 1.png";

const SelectedProjects = () => {
  // ===== SCROLL ANIMATION VARIANTS =====

  //  ============ CARD 1 ==============
  const fadeSlideUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const staggerItem = {
    hidden: { opacity: 0, scale: 0.3, y: 30 },
    visible: {
      opacity: 1,
      scale: [0.3, 1.1, 0.9, 1],
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  // ============= CARD 2 ==============

  const containerVariants = {
    hidden: {
      opacity: 0,
      y: 100,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.3, // Children will appear 0.15s apart
        delayChildren: 0.8, // Wait 0.2s before children start
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // =================

  // ===== REFS FOR EACH SECTION =====
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const card4Ref = useRef(null);
  const card5Ref = useRef(null);
  const card6Ref = useRef(null);
  const aboutSectionRef = useRef(null);
  const techStackSectionRef = useRef(null);
  const mobileStackRef = useRef(null);
  const mobileContactRef = useRef(null);
  const desktopContactRef = useRef(null);

  // ===== USE IN VIEW HOOKS =====
  const card1InView = useInView(card1Ref, { once: true, amount: 0.3 });
  const card2InView = useInView(card2Ref, { once: true, amount: 0.3 });
  const card3InView = useInView(card3Ref, { once: true, amount: 0.3 });
  const card4InView = useInView(card4Ref, { once: true, amount: 0.3 });
  const card5InView = useInView(card5Ref, { once: true, amount: 0.3 });
  const card6InView = useInView(card6Ref, { once: true, amount: 0.3 });
  const aboutInView = useInView(aboutSectionRef, { once: true, amount: 0.2 });
  const techStackInView = useInView(techStackSectionRef, {
    once: true,
    amount: 0.3,
  });
  const mobileStackInView = useInView(mobileStackRef, {
    once: true,
    amount: 0.3,
  });
  const mobileContactInView = useInView(mobileContactRef, {
    once: true,
    amount: 0.3,
  });
  const desktopContactInView = useInView(desktopContactRef, {
    once: true,
    amount: 0.3,
  });

  // ===== EXISTING CODE =====
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const techStack = [
    { src: react, name: "React" },
    { src: query, name: "React Query" },
    { src: node, name: "NodeJs" },
    { src: typescript, name: "TypeScript" },
    { src: saas, name: "SAAS" },
    { src: framer, name: "Framer Motion" },
    { src: express, name: "ExpressJs" },
    { src: javaScript, name: "JavaScript" },
    { src: redux, name: "Redux" },
    { src: mongo, name: "MongoDB" },
    { src: git2, name: "Git" },
    { src: styled, name: "Styled Components" },
    { src: tailwind, name: "TailwindCSS" },
    { src: next, name: "Next.js" },
    { src: supabase, name: "Supabase" },
  ];

  const imageRef = useRef(null);
  const textRef = useRef(null);
  const viewCodeRef = useRef(null);
  const livePreviewRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.from(imageRef.current, { y: 100, opacity: 0, duration: 0.8 })
      .from(textRef.current, { x: -50, opacity: 0, duration: 0.6 }, "-=0.4")
      .from(viewCodeRef.current, { y: 100, opacity: 0, duration: 0.8 }, "-=0.8")
      .from(livePreviewRef.current, { opacity: 0, duration: 0.5 }, "+=2");
  }, []);

  const [isVisible, setIsVisible] = useState(false);
  const firstCardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 1 }
    );

    if (firstCardRef.current) {
      observer.observe(firstCardRef.current);
    }

    return () => {
      if (firstCardRef.current) {
        observer.unobserve(firstCardRef.current);
      }
    };
  }, []);

  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const resizeGridItems = () => {
      const items = grid.querySelectorAll(".masonry-item");
      items.forEach((item) => {
        const content = item.querySelector(".masonry-content");
        const rowHeight = 10;
        const rowGap = 24;
        const contentHeight = content.getBoundingClientRect().height;
        const rowSpan = Math.ceil(
          (contentHeight + rowGap) / (rowHeight + rowGap)
        );
        item.style.gridRowEnd = `span ${rowSpan}`;
      });
    };

    resizeGridItems();
    window.addEventListener("resize", resizeGridItems);
    return () => window.removeEventListener("resize", resizeGridItems);
  }, []);

  return (
    <>
      <div className="relative md:block hidden ">
        {/* Desktop version of cards with SCROLL ANIMATIONS */}
        <section id=".projects" className="relative md:h-[3000px]">
          {/* CARD 1 */}
          <motion.div
            ref={card1Ref}
            initial="hidden"
            animate={card1InView ? "visible" : "hidden"}
            variants={fadeSlideUp}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="md:block hidden relative bottom-[450px] left-[250px]"
          >
            <motion.div
              variants={staggerContainer}
              className="text-white w-[559px] h-[708px] p-[32px] rounded-[32px] bg-[#0E0E0E]"
            >
              <motion.img
                variants={staggerItem}
                src={linkShare}
                alt="project preview"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4 }}
                className="w-[495px] mx-auto h-[292px] rounded-[24px]"
              />

              <div className="mx-auto">
                <motion.div variants={staggerItem} className="mt-3">
                  <h5 className="text-[32px] font-normal">
                    A Developer Link Management Platform
                  </h5>
                  <p className="text-[16px] font-extralight text-gray-500 mt-2 max-w-[480px]">
                    DevLinks is a web app for managing and sharing links easily.
                    It offers link CRUD, drag-and-drop, real-time previews, and
                    profile setup with pictures.
                  </p>
                </motion.div>

                <motion.div
                  variants={staggerItem}
                  className="flex gap-[18px] mt-8"
                  aria-hidden
                >
                  <img src={react} alt="React" className="w-[24px] h-[24px]" />
                  <img
                    src={typescript}
                    alt="TypeScript"
                    className="w-[24px] h-[24px]"
                  />
                  <img src={next} alt="Next" className="w-[24px] h-[24px]" />
                  <img
                    src={express}
                    alt="Express"
                    className="w-[24px] h-[24px]"
                  />
                  <img src={mongo} alt="Mongo" className="w-[24px] h-[24px]" />
                  <img
                    src={tail}
                    alt="Tailwind"
                    className="w-[24px] h-[24px]"
                  />
                </motion.div>
              </div>
              <motion.div variants={staggerItem} className="flex gap-4 mt-14">
                {/* Live Preview */}
                <a
                  href="https://your-live-preview-link.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black rounded-[16px] w-[126px] h-[44px] 
               font-light text-[16px] flex items-center justify-center"
                >
                  Live Preview
                </a>

                {/* View Code */}
                <a
                  href="https://github.com/your-repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-[16px] w-[140px] bg-black 
               text-white border px-4 border-white"
                >
                  <span className="font-light ">View Code</span>
                  <img src={git} alt="git" className="w-[20px] h-[19.67px]" />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            ref={card2Ref}
            initial="hidden"
            animate={card2InView ? "visible" : "hidden"}
            variants={containerVariants}
            whileHover={{
              scale: 1.02,
              rotateY: 5,
              rotateX: -5,
              transition: { duration: 0.3 },
            }}
            className="md:block hidden relative bottom-[690px] right-[375px]"
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
          >
            <div className="text-white w-[559px] h-[708px] p-[32px] rounded-[32px] bg-[#0E0E0E]">
              <motion.img
                variants={itemVariants}
                src={tidoy}
                alt=""
                className="w-[495px] h-[292px] mx-auto rounded-[24px]"
              />
              <div className="mx-auto">
                <motion.h5
                  variants={itemVariants}
                  className="text-[32px] font-normal mt-3"
                >
                  Tidoy - An Airbnb Property Management Solution
                </motion.h5>
                <motion.p
                  variants={itemVariants}
                  className="text-[16px] font-extralight text-gray-500 mt-2"
                >
                  A full-stack web application helping Airbnb hosts manage
                  properties, bookings, and cleaning schedules efficiently
                </motion.p>
                <motion.div
                  variants={itemVariants}
                  className="flex gap-[18px] mt-8 w-[32px] h-[32px]"
                >
                  <img src={react} alt="" />
                  <img src={redux} alt="" />
                  <img src={framer} alt="" />
                  <img src={tail} alt="" />
                </motion.div>
              </div>
              <motion.div variants={staggerItem} className="flex gap-4 mt-14">
                {/* Live Preview */}
                <a
                  href="https://your-live-preview-link.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black rounded-[16px] w-[126px] h-[44px] 
               font-light text-[16px] flex items-center justify-center"
                >
                  Live Preview
                </a>

                {/* View Code */}
                <a
                  href="https://github.com/your-repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-[16px] w-[140px] bg-black 
               text-white border px-4 border-white"
                >
                  <span className="font-light">View Code</span>
                  <img src={git} alt="git" className="w-[20px] h-[19.67px]" />
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            ref={card3Ref}
            initial="hidden"
            animate={card3InView ? "visible" : "hidden"}
            variants={fadeSlideUp}
            className="md:block hidden relative bottom-[780px] left-[250px]"
          >
            <div className="text-white w-[559px] h-[708px] p-[32px] rounded-[32px] bg-[#0E0E0E]">
              <img
                src={head2}
                alt=""
                className="w-[495px] mx-auto rounded-[24px] h-[292px]"
              />
              <div className="mx-auto">
                <h5 className="text-[32px] font-normal mt-3">
                  A responsive Admin Dashboard Interface
                </h5>
                <p className="text-[16px] font-extralight text-gray-500 mt-2">
                  A frontend admin dashboard displaying total users, booked
                  properties, and a complete property catalog. Also enables
                  administrators to add new properties.
                </p>
                <div className="flex gap-[18px] mt-8 w-[32px] h-[32px]">
                  <img src={react} alt="" />
                  <img src={typescript} alt="" />
                  <img src={glogo} alt="" />
                  <img src={tail} alt="" />
                </div>
              </div>
              <div className="flex gap-4 mt-14">
                <button className="bg-white text-black rounded-[16px] w-[126px] h-[44px] font-light text-[16px]">
                  Live Preview
                </button>
                <div className="flex gap-2 rounded-[16px] w-[140px] bg-black text-white border px-4 border-white">
                  <button className="text-center font-light text-white">
                    View Code
                  </button>
                  <img src={git} alt="" className="w-[20px] h-[19.67px] mt-3" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* CARD 4 */}
          <motion.div
            ref={card4Ref}
            initial="hidden"
            animate={card4InView ? "visible" : "hidden"}
            variants={fadeSlideUp}
            className="md:block hidden relative bottom-[1100px] right-[375px]"
          >
            <div className="text-white w-[559px] h-[708px] p-[32px] rounded-[32px] bg-[#0E0E0E]">
              <img
                src={task}
                alt=""
                className="w-[495px] h-[292px] mx-auto rounded-[24px]"
              />
              <div className="mx-auto">
                <h5 className="text-[32px] font-normal mt-3">
                  An Interactive Personal Task Manager App
                </h5>
                <p className="text-[16px] font-extralight text-gray-500 mt-2">
                  The Personal Task Manager app is a full-stack project
                  management tool for creating, updating, and managing tasks and
                  It includes task tracking
                </p>
                <div className="flex gap-[18px] mt-8 w-[32px] h-[32px]">
                  <img src={react} alt="" />
                  <img src={typescript} alt="" />
                  <img src={next} alt="" />
                  <img src={framer} alt="" />
                  <img src={tail} alt="" />
                </div>
              </div>
              <div className="flex gap-4 mt-14">
                <button className="bg-white text-black rounded-[16px] w-[126px] h-[44px] font-light text-[16px]">
                  Live Preview
                </button>
                <div className="flex gap-2 rounded-[16px] w-[140px] bg-black text-white border px-4 border-white">
                  <button className="text-center font-light text-white">
                    View Code
                  </button>
                  <img src={git} alt="" className="w-[20px] h-[19.67px] mt-3" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* CARD 5 */}
          <motion.div
            ref={card5Ref}
            initial="hidden"
            animate={card5InView ? "visible" : "hidden"}
            variants={fadeSlideUp}
            className="md:block hidden relative bottom-[1100px] left-[250px]"
          >
            <div className="text-white w-[559px] h-[708px] p-[32px] rounded-[32px] bg-[#0E0E0E]">
              <img src={head2} alt="" className="w-[495px] mx-auto" />
              <div className="mx-auto">
                <h5 className="text-[32px] font-normal mt-3">
                  A Developer Link Management Platform
                </h5>
                <p className="text-[16px] font-extralight text-gray-500 mt-2">
                  DevLinks is a web app for managing and sharing links easily.
                  It offers link CRUD, drag-and-drop, real-time previews, and
                  profile setup with pictures.
                </p>
                <div className="flex gap-[18px] mt-8 w-[32px] h-[32px]">
                  <img src={react} alt="" />
                  <img src={typescript} alt="" />
                  <img src={framer} alt="" />
                  <img src={tail} alt="" />
                </div>
              </div>
              <div className="flex gap-4 mt-14">
                <button className="bg-white text-black rounded-[16px] w-[126px] h-[44px] font-light text-[16px]">
                  Live Preview
                </button>
                <div className="flex gap-2 rounded-[16px] w-[140px] bg-black text-white border px-4 border-white">
                  <button className="text-center font-light text-white">
                    View Code
                  </button>
                  <img src={git} alt="" className="w-[20px] h-[19.67px] mt-3" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* CARD 6 */}
          <motion.div
            ref={card6Ref}
            initial="hidden"
            animate={card6InView ? "visible" : "hidden"}
            variants={fadeSlideUp}
            className="md:block hidden relative bottom-[1300px] right-[375px]"
          >
            <div className="text-white w-[559px] h-[708px] p-[32px] rounded-[32px] bg-[#0E0E0E]">
              <img src={head2} alt="" className="w-[495px] mx-auto" />
              <div className="mx-auto">
                <h5 className="text-[32px] font-normal mt-3">
                  A Developer Link Management Platform
                </h5>
                <p className="text-[16px] font-extralight text-gray-500 mt-2">
                  DevLinks is a web app for managing and sharing links easily.
                  It offers link CRUD, drag-and-drop, real-time previews, and
                  profile setup with pictures.
                </p>
                <div className="flex gap-[18px] mt-8 w-[32px] h-[32px]">
                  <img src={react} alt="" />
                  <img src={typescript} alt="" />
                  <img src={next} alt="" />
                  <img src={tail} alt="" />
                </div>
              </div>
              <div className="flex gap-4 mt-14">
                <button className="bg-white text-black rounded-[16px] w-[126px] h-[44px] font-light text-[16px]">
                  Live Preview
                </button>
                <div className="flex gap-2 rounded-[16px] w-[140px] bg-black text-white border px-4 border-white">
                  <button className="text-center font-light text-white">
                    View Code
                  </button>
                  <img src={git} alt="" className="w-[20px] h-[19.67px] mt-3" />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ABOUT SECTION with scroll animation */}
        <motion.section
          ref={aboutSectionRef}
          initial="hidden"
          animate={aboutInView ? "visible" : "hidden"}
          variants={staggerContainer}
          id="about"
          className="hidden md:flex flex-row items-start justify-between mt-20 mx-auto w-[1236px] -translate-x-90 scale-[0.9] origin-top-left"
        >
          <section
            id=".about"
            className="flex flex-col justify-start text-left"
          >
            <BreakingText text="Building, Breaking, Fixing — Repeat 😎" />

            <motion.div
              variants={staggerItem}
              className="border border-[#0E0E0E] bg-[#0E0E0E] h-[362px] w-[809.5px] rounded-[32px] py-[32px] px-[24px]"
            >
              <KineticText text="I write code, break things, fix them, and somehow make it all work. I build web apps with Next.js, React, and Node.js, making sure they don't just run but run well. Sometimes, I add animations — because why not?" />

              <div className="mt-10">
                <KineticText text="I've built games, dashboards, and real-time apps, always finding new ways to make things faster, smoother, and less boring. If I'm not coding, I'm probably deep into a console game, trying to beat a final boss or just enjoying the pixels." />
              </div>
            </motion.div>
          </section>

          <motion.div variants={staggerItem} className="mt-20 ml-11">
            <ShatteredImage
              src={broken}
              rows={6}
              cols={6}
              duration={2400}
              pauseBetween={5000}
              autoplay={true}
              triggerOnView={true}
            />
          </motion.div>
        </motion.section>

        {/* MOBILE TECH STACK with scroll animation */}
        <motion.div
          ref={mobileStackRef}
          initial="hidden"
          animate={mobileStackInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="mt-18"
        >
          <div className="flex flex-col md:hidden mt-8 items-center">
            <motion.h6
              variants={staggerItem}
              className="font-light text-[28px] text-[#FFFFFF] text-center mb-6"
            >
              My Tech Stack
            </motion.h6>
            <motion.img
              variants={staggerItem}
              src={stack}
              alt="Tech stack"
              className="w-[342px] mb-8"
            />
            <motion.img
              variants={staggerItem}
              src={laptop}
              alt="Laptop"
              className="w-[342px]"
            />
          </div>
        </motion.div>

        {/* DESKTOP TECH STACK with scroll animation */}
        <motion.div
          ref={techStackSectionRef}
          initial="hidden"
          animate={techStackInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="md:block hidden max-w-[1236.5px] h-[441px]"
        >
          <div className="justify-start self-start relative right-89 bottom-12">
            <motion.h6
              variants={staggerItem}
              className="font-light text-[40px] text-[#FFFFFF] text-left ml-2"
            >
              My Tech Stack
            </motion.h6>
            /* ------------ Paste this in place of your current motion.div block
            ------------ */
            <motion.div
              variants={staggerItem}
              className="hidden md:block border w-[550px] h-[367px] p-[24px] rounded-[24px] bg-[#0E0E0E] overflow-hidden"
            >
              {/* sliding track: animates x from 0 -> -50% (second copy fills in) */}
              <motion.div
                className="flex w-max will-change-transform"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                style={{ display: "flex" }}
              >
                {/* copy A: your exact grid (kept identical) */}
                <div className="grid grid-cols-3 gap-x-4 gap-y-8 w-[550px]">
                  {techStack.map((tech, index) => (
                    <div
                      key={`a-${index}`}
                      className="flex items-center gap-2 text-white hover:scale-105 transition-transform duration-300 font-light"
                    >
                      <img
                        src={tech.src}
                        alt={tech.name}
                        className="w-[35px] h-[35px] object-contain flex-shrink-0"
                      />
                      <span className="text-[14px] font-thin whitespace-nowrap overflow-hidden text-ellipsis">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* copy B: duplicate so loop is seamless */}
                <div className="grid grid-cols-3 gap-x-4 gap-y-4 w-[550px]">
                  {techStack.map((tech, index) => (
                    <div
                      key={`b-${index}`}
                      className="flex items-center gap-2 text-white hover:scale-105 transition-transform duration-300"
                    >
                      <img
                        src={tech.src}
                        alt={tech.name}
                        className="w-[35px] h-[35px] object-contain flex-shrink-0"
                      />
                      <span className="text-[14px] font-light whitespace-nowrap overflow-hidden text-ellipsis">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.img
            variants={staggerItem}
            src={laptop2}
            alt="Laptop"
            className="w-[550px] h-[367px] max-w-none block relative left-55 bottom-103 breathe"
            decoding="async"
          />
        </motion.div>

        {/* MOBILE CONTACT with scroll animation */}
        <motion.div
          ref={mobileContactRef}
          initial="hidden"
          animate={mobileContactInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="block md:hidden flex flex-col mt-20 relative pl-6"
        >
          <motion.div variants={staggerItem}>
            <h5 className="text-[28px] font-light text-[#FFFFFF] zoom-shark">
              Say hello
            </h5>
            <p className="text-[12px] font-light text-gray-400">
              Have a project in mind? Let's work together.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="justify-end flex absolute top-4 left-73 zoom-shark"
          >
            <img src={arr} alt="" />
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="font-light text-gray-600 text-[25px] w-[382px] mt-8"
          >
            <a href="mailto:Idowu.daniel@outlook.com">
              Idowu.daniel@outlook.com
            </a>
          </motion.p>

          <motion.div
            variants={staggerItem}
            id="contact"
            className="flex gap-8 mt-8 mb-18"
          >
            <a href="https://wa.me/2349121801655">
              <img
                src={wa}
                alt="WhatsApp"
                className="w-[19.75px] h-[19.84px]"
              />
            </a>
            <a href="http://linkedin.com/in/idowu-daniel-144a17363">
              <img
                src={link}
                alt="GitHub"
                className="w-[19.75px] h-[19.84px]"
              />
            </a>
            <a href="https://github.com/idowu113910">
              <img src={git} alt="" className="w-[19.75px] h-[19.84px]" />
            </a>
          </motion.div>
        </motion.div>

        {/* DESKTOP CONTACT with scroll animation */}
        <motion.div
          ref={desktopContactRef}
          initial="hidden"
          animate={desktopContactInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="hidden md:flex flex-col items-start relative right-96 w-[1221px] mt-24 space-x-12"
        >
          <motion.div
            id=".contact"
            variants={staggerItem}
            className="w-full ml-4 mt-2"
          >
            <h5 className="text-[64px] font-light text-[#FFFFFF] text-left">
              Say hello
            </h5>
            <p className="text-[38px] font-light text-gray-400 text-left">
              Have a project in mind? Let's work together.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItem}
            id="about"
            className="absolute top-6 right-0 flex gap-8 items-center"
          >
            <img
              src={arr}
              alt=""
              className="w-[117px] h-[117px] transition-transform duration-300 hover:scale-110"
            />

            <div className="absolute top-82 right-5 gap-9 flex w-[150px]">
              <a
                href="https://wa.me/2349121801655"
                className="transition-transform duration-300 hover:scale-125"
              >
                <img src={wa} alt="WhatsApp" className="w-[60px] " />
              </a>

              <a
                href="http://linkedin.com/in/idowu-daniel-144a17363"
                className="transition-transform duration-300 hover:scale-125"
              >
                <img src={link} alt="LinkedIn" className="w-[60px]" />
              </a>

              <a
                href="https://github.com/idowu113910"
                className="transition-transform duration-300 hover:scale-125"
              >
                <img src={git} alt="GitHub" className="w-[60px]" />
              </a>
            </div>
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="font-light text-gray-600 hover:text-[#FFFFFF] text-[65px] ml-4 w-[702px] text-left mt-38 mb-25"
          >
            <a href="mailto:Idowu.daniel@outlook.com">
              Idowu.daniel@outlook.com
            </a>
          </motion.p>
        </motion.div>
      </div>
    </>
  );
};

export default SelectedProjects;
