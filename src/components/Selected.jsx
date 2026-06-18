import React from "react";
import head1 from "../assets/project head img 1.png";
import pro from "../assets/project img.png";
import git from "../assets/git git hub.svg";
import head2 from "../assets/Tidoy img.jpeg";
import tidoy from "../assets/Tidoy img.jpeg";
import admin from "../assets/Admin Booking.png";
import head4 from "../assets/projects img 4.png";
import head5 from "../assets/projects img 5.png";
import head6 from "../assets/project img 6.png";
import broken from "../assets/broken img.png";
import stack from "../assets/tech stack svg.svg";
import laptop from "../assets/laptop.png";
import task from "../assets/task manager.png";
import arr from "../assets/mdi_arrow-top-right.svg";
import wa from "../assets/whatsapp.svg";
import link from "../assets/linkedin in.svg";
import { motion, useInView } from "framer-motion";
import ShatteredImage from "../pages/ShatterImage";
import BreakingText from "./BreakingText";
import linkShare from "../assets/devlinks 1 mobile.png";

const projects = [
  {
    id: 1,
    title: "",
    subtitle: "A Developer Link Management Platform",
    description:
      "DevLinks is a web app for managing and sharing links easily. It offers link CRUD, drag-and-drop, real-time previews, and profile setup with pictures.",
    image: linkShare,
    techImage: pro,
    previewUrl: "https://github.com/idowu113910/Link-Sharing-App.git",
    repoUrl: "https://link-sharing-webpage.vercel.app",
  },
  {
    id: 2,
    title: "",
    subtitle: "Tidoy - An Airbnb Property Management Solution",
    description:
      "A full-stack web application helping Airbnb hosts manage properties, bookings, and cleaning schedules efficiently",
    image: tidoy,
    techImage: pro,
    previewUrl: "tidoy-air-bnb.vercel.app",
    repoUrl: "https://github.com/idowu113910/Tidoy-Air-BnB.git",
  },
  {
    id: 3,
    title: "Project Three",
    subtitle: "A responsive Admin Dashboard Interface",
    description:
      "A frontend admin dashboard displaying total users, booked properties, and a complete property catalog. Also enables administrators to add new properties.",
    image: admin,
    techImage: pro,
    previewUrl: "https://example.com/proj-3",
    repoUrl: "https://github.com/yourname/proj-3",
  },
  {
    id: 4,
    title: "",
    subtitle: "An Interactive Personal Task Manager App",
    description:
      "The Personal Task Manager app is a full-stack project management tool for creating, updating, and managing tasks and It includes task tracking",
    image: task,
    techImage: pro,
    previewUrl: "https://example.com/proj-4",
    repoUrl: "https://github.com/yourname/proj-4",
  },
  {
    id: 5,
    title: "Project Five",
    subtitle: "Assure Website",
    description:
      "Assure is a virtual care delivery to empower both patients and clinicians.",
    image: head5,
    techImage: pro,
    previewUrl: "https://example.com/proj-5",
    repoUrl: "https://github.com/yourname/proj-5",
  },
  {
    id: 6,
    title: "Project Six",
    subtitle: "An Interactive and Engaging Hangman Challenge",
    description:
      "The Hangman Game lets you test your knowledge across six categories—movies, TV shows, animals, capitals, countries, and sports. With 8 guesses,",
    image: head6,
    techImage: pro,
    previewUrl: "https://example.com/proj-6",
    repoUrl: "https://github.com/yourname/proj-6",
  },
];

// ------------------------------
// Variants
// ------------------------------
const cardVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.995 },
  visible: (customDelay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      delay: customDelay,
    },
  }),
};

const imgVariant = {
  hidden: { opacity: 0, y: 18, scale: 0.99 },
  visible: (customDelay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut", delay: customDelay },
  }),
};

const simpleFadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerItem = {
  hidden: { opacity: 0, scale: 0.3, y: 30 },
  visible: {
    opacity: 1,
    scale: [0.3, 1.1, 0.9, 1],
    y: 0,
    transition: { duration: 1, ease: "easeOut" },
  },
};

// ------------------------------
// ProjectCard
// ------------------------------
const ProjectCard = ({ project, index }) => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });
  const delayFactor = index * 0.18;

  return (
    <motion.div
      ref={ref}
      // ✅ w-full with max-width instead of fixed px width
      className="w-full max-w-[342px] min-h-[504px] border bg-[#0E0E0E] rounded-[21px] p-4"
      variants={cardVariant}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delayFactor}
    >
      {/* Project image — full width, fixed height */}
      <motion.img
        src={project.image}
        alt={project.title || `project-${project.id}`}
        className="w-full h-[198px] object-cover rounded-[16px]"
        variants={imgVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={delayFactor + 0.02}
      />

      <motion.p
        className="font-thin text-white text-[18px] mt-3 leading-snug"
        variants={cardVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={delayFactor + 0.06}
      >
        {project.subtitle}
      </motion.p>

      <motion.p
        className="font-thin mt-1.5 text-gray-500 text-[13px] leading-relaxed"
        variants={cardVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={delayFactor + 0.08}
      >
        {project.description}
      </motion.p>

      {/* Tech stack */}
      <motion.div
        className="mt-4 h-[21px]"
        variants={cardVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={delayFactor + 0.12}
      >
        <img
          src={project.techImage}
          alt="tech stack"
          className="h-full w-auto"
        />
      </motion.div>

      {/* Buttons */}
      <div className="flex text-white mt-8 gap-3 flex-wrap">
        <motion.a
          href={project.previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[10px] bg-white text-black px-4 h-[30px] flex items-center justify-center font-light text-[13px]"
          variants={cardVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={delayFactor + 0.18}
        >
          Live Preview
        </motion.a>

        <motion.a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 border border-white rounded-[10px] h-[30px] px-4 justify-center"
          variants={cardVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={delayFactor + 0.22}
        >
          <span className="font-light text-[13px]">View Code</span>
          <img src={git} alt="GitHub" className="w-[13px] h-[13px]" />
        </motion.a>
      </div>
    </motion.div>
  );
};

// ------------------------------
// AboutAnimated
// ------------------------------
const AboutAnimated = () => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.16 });

  return (
    <motion.div
      ref={ref}
      className="w-full"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerItem}
    >
      <motion.h4 variants={simpleFadeUp}>
        = <BreakingText text="Building, Breaking, Fixing — Repeat 😎" />
      </motion.h4>

      {/* ✅ w-full instead of fixed w-[370px] */}
      <motion.div
        className="w-full mx-auto mt-8 text-left border bg-[#0E0E0E] rounded-[16px] p-4 special-heading"
        variants={simpleFadeUp}
      >
        <motion.p
          className="font-light text-[15px] text-gray-400 leading-relaxed"
          variants={simpleFadeUp}
        >
          I write code, break things, fix them, and somehow make it all work. I
          build web apps with Next.js, React, and Node.js, making sure they
          don't just run but run well. Sometimes, I add animations—because why
          not?
        </motion.p>

        <motion.p
          className="font-light text-[13px] mt-4 text-gray-400 leading-relaxed"
          variants={simpleFadeUp}
        >
          I've built games, dashboards, and real-time apps, always finding new
          ways to make things faster, smoother, and less boring. If I'm not
          coding, I'm probably deep into a console game, trying to beat a final
          boss or just enjoying the pixels.
        </motion.p>
      </motion.div>

      {/* ✅ w-full instead of fixed w-[320px] */}
      <motion.div
        className="w-full max-w-[320px] mx-auto mt-8"
        variants={imgVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={0.08}
      >
        <ShatteredImage
          src={broken}
          rows={6}
          cols={6}
          duration={2400}
          pauseBetween={5000}
          autoplay={true}
          triggerOnView={true}
          className="w-full h-auto"
        />
      </motion.div>
    </motion.div>
  );
};

// ------------------------------
// TechStackAnimated
// ------------------------------
const TechStackAnimated = () => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <motion.div
      ref={ref}
      className="flex flex-col md:hidden mt-8 items-center px-4"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.12, delayChildren: 0.04 },
        },
      }}
    >
      <motion.h6
        className="font-light text-[26px] text-white text-center mb-6"
        variants={simpleFadeUp}
      >
        My Tech Stack
      </motion.h6>

      {/* ✅ w-full instead of fixed w-[342px] */}
      <motion.img
        src={stack}
        alt="Tech stack"
        className="w-full max-w-[342px] mb-8"
        variants={imgVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={0.06}
      />

      <motion.img
        src={laptop}
        alt="Laptop"
        className="w-full max-w-[342px]"
        variants={imgVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={0.12}
      />
    </motion.div>
  );
};

// ------------------------------
// ContactAnimated
// ------------------------------
const ContactAnimated = () => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const arrowVariant = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const textFade = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      ref={ref}
      // ✅ px-4 for padding, relative positioning kept, w-[382px] removed
      className="block md:hidden flex flex-col mt-20 relative px-4"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
      }}
    >
      <motion.div variants={textFade}>
        <h5 className="text-[28px] font-light text-white">Say hello</h5>
        <p className="text-[12px] font-light text-gray-400">
          Have a project in mind? Let's work together.
        </p>
      </motion.div>

      <motion.div
        variants={arrowVariant}
        className="justify-end flex absolute top-4 right-4 hidden" // ✅ right-4 instead of left-73
      >
        <img src={arr} alt="arrow" />
      </motion.div>

      {/* ✅ w-full instead of fixed w-[382px] */}
      <motion.p
        variants={textFade}
        className="font-light text-gray-600 text-[20px] w-full mt-8 hover:text-white break-all"
      >
        <a href="mailto:Idowu.daniel@outlook.com">Idowu.daniel@outlook.com</a>
      </motion.p>

      <motion.div
        variants={staggerItem}
        id="contact"
        className="flex gap-8 mt-8 mb-18"
      >
        <a href="https://wa.me/2349121801655">
          <img src={wa} alt="WhatsApp" className="w-5 h-5" />
        </a>
        <a href="http://linkedin.com/in/idowu-daniel-144a17363">
          <img src={link} alt="LinkedIn" className="w-5 h-5" />
        </a>
        <a href="https://github.com/idowu113910">
          <img src={git} alt="GitHub" className="w-5 h-5" />
        </a>
      </motion.div>
    </motion.div>
  );
};

// ------------------------------
// Main Selected component
// ------------------------------
const Selected = () => {
  return (
    // ✅ px-4 wrapper so everything has safe padding on small screens
    <div className="px-4">
      <section
        id="projects"
        className="block md:hidden flex flex-col gap-8 items-center mt-10 md:mt-8 mx-auto py-10"
      >
        {projects.map((project, index) => (
          <ProjectCard project={project} key={project.id} index={index} />
        ))}
      </section>

      <section
        id="about"
        // ✅ w-full instead of fixed w-[382px]
        className="block md:hidden mt-20 mx-auto w-full text-center"
      >
        <AboutAnimated />
      </section>

      <div className="mt-18">
        <TechStackAnimated />
        <ContactAnimated />
      </div>
    </div>
  );
};

export default Selected;
