import React from "react";
import head1 from "../assets/project head img 1.png";
import pro from "../assets/project img.png";
import git from "../assets/GitHub.png";
import head2 from "../assets/projects img 2.png";
import head3 from "../assets/projects img 3.png";
import head4 from "../assets/projects img 4.png";
import head5 from "../assets/projects img 5.png";
import head6 from "../assets/project img 6.png";
import broken from "../assets/broken img.png";
import stack from "../assets/Tech Stack.png";
import laptop from "../assets/laptop.png";
import arr from "../assets/arr.png";
import wa from "../assets/WA img.png";
import link from "../assets/linkedin img.png";
import { motion, useInView } from "framer-motion";
import ShatteredImage from "../pages/ShatterImage";
import BreakingText from "./BreakingText";

const projects = [
  {
    id: 1,
    title: "Connect Four (AI & Multiplayer)",
    subtitle: "An Interactive Offline Game with AI & Multiplayer",
    description:
      "Connect Four is a classic strategy game where you drop discs into a grid to connect four in a row. Play against our competitive AI that challenges your skills and blocks your moves.",
    image: head1,
    techImage: pro,
    previewUrl: "https://example.com/connect-four",
    repoUrl: "https://github.com/yourname/connect-four",
  },
  {
    id: 2,
    title: "",
    subtitle: "A Developer Link Management Platform",
    description:
      "DevLinks is a web app for managing and sharing links easily. It offers link CRUD, drag-and-drop, real-time previews, and profile setup with pictures.",
    image: head2,
    techImage: pro,
    previewUrl: "https://example.com/proj-2",
    repoUrl: "https://github.com/yourname/proj-2",
  },
  {
    id: 3,
    title: "Project Three",
    subtitle: "An Interactive Kanban Board for Task Management",
    description:
      "The Kanban app is a full-stack project management tool for creating, updating, and managing boards and tasks. It includes task tracking, column moves, sidebar toggle, and theme switching.",
    image: head3,
    techImage: pro,
    previewUrl: "https://example.com/proj-3",
    repoUrl: "https://github.com/yourname/proj-3",
  },
  {
    id: 4,
    title: "Project Four",
    subtitle: "Jikoo Website",
    description:
      "ikoo connects you to the finest restaurants, delivering delicious meals to your doorstep with ease.",
    image: head4,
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
      "The Hangman Game lets you test your knowledge across six categories—movies, TV shows, animals, capitals, countries, and sports. With 8 guesses, challenge your word skills and uncover hidden phrases before the hangman is complete!",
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
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

// ------------------------------
// ProjectCard component — each card handles its own in-view
// ------------------------------
const ProjectCard = ({ project, index }) => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });
  const delayFactor = index * 0.18;

  return (
    <motion.div
      ref={ref}
      className="w-[342px] h-[504px] border bg-[#0E0E0E] rounded-[21.24px] p-[20px]"
      variants={cardVariant}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delayFactor}
    >
      {/* Top Section */}
      <div className="text-white">
        <motion.img
          src={project.image}
          alt={project.title || `project-${project.id}`}
          className="w-full rounded-md"
          variants={imgVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={delayFactor + 0.02}
        />
        <motion.p
          className="font-normal text-[20px] mt-3"
          variants={cardVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={delayFactor + 0.06}
        >
          {project.subtitle}
        </motion.p>
        <motion.p
          className="font-thin mt-1.5 text-gray-500 text-[14px]"
          variants={cardVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={delayFactor + 0.08}
        >
          {project.description}
        </motion.p>
      </div>

      {/* Tech stack image */}
      <motion.div
        className="mt-4 w-[120.8px] h-[21.24px]"
        variants={cardVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={delayFactor + 0.12}
      >
        <motion.img
          src={project.techImage}
          alt={`${project.title} tech stack`}
          className="w-full"
          variants={imgVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={delayFactor + 0.14}
        />
      </motion.div>

      {/* Buttons */}
      <div className="flex text-white mt-10 gap-4">
        <motion.a
          href={project.previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[10.62px] bg-[#FFFFFF] text-[#000000] w-[103.24px] h-[29.93px] flex items-center justify-center font-light text-[14px]"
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
          className="flex items-center gap-2 border-[0.66px] border-[#FFFFFF] rounded-[10.62px] h-[29.93px] w-[109.83px] justify-center"
          variants={cardVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={delayFactor + 0.22}
        >
          <span className="font-light text-[14px]">View Code</span>
          <motion.img
            src={git}
            alt="GitHub"
            className="w-[13.28px] h-[13.28px]"
            variants={imgVariant}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={delayFactor + 0.24}
          />
        </motion.a>
      </div>
    </motion.div>
  );
};

// ------------------------------
// AboutAnimated component that animates its text + broken image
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

      <motion.div
        className="w-[370px] mx-auto mt-8 text-left border  bg-[#0E0E0E] rounded-[16px] p-[16px] special-heading"
        variants={simpleFadeUp}
      >
        <motion.p
          className="font-light text-[16px] text-gray-400"
          variants={simpleFadeUp}
        >
          I write code, break things, fix them, and somehow make it all work. I
          build web apps with Next.js, React, and Node.js, making sure they
          don’t just run but run well. Sometimes, I add animations—because why
          not?
        </motion.p>

        <motion.p
          className="font-light text-[14px] mt-4 text-gray-400"
          variants={simpleFadeUp}
        >
          I’ve built games, dashboards, and real-time apps, always finding new
          ways to make things faster, smoother, and less boring. If I’m not
          coding, I’m probably deep into a console game, trying to beat a final
          boss or just enjoying the pixels.
        </motion.p>
      </motion.div>

      <motion.div
        className="w-[320px] mx-auto mt-8"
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
// TechStackAnimated component for stack + laptop images
// ------------------------------
const TechStackAnimated = () => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <motion.div
      ref={ref}
      className="flex flex-col md:hidden mt-8 items-center"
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
        className="font-light text-[28px] text-[#FFFFFF] text-center mb-6"
        variants={simpleFadeUp}
      >
        My Tech Stack
      </motion.h6>

      <motion.img
        src={stack}
        alt="Tech stack"
        className="w-[342px] mb-8"
        variants={imgVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={0.06}
      />

      <motion.img
        src={laptop}
        alt="Laptop"
        className="w-[342px]"
        variants={imgVariant}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        custom={0.12}
      />
    </motion.div>
  );
};

// ------------------------------
// ContactAnimated - the "Say hello" section (placed after TechStackAnimated)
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
      className="block md:hidden flex flex-col mt-20 relative pl-6"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
      }}
    >
      <motion.div variants={textFade}>
        <h5 className="text-[28px] font-light text-[#FFFFFF]">Say hello</h5>
        <p className="text-[12px] font-light text-gray-400">
          Have a project in mind? Let's work together.
        </p>
      </motion.div>

      <motion.div
        variants={arrowVariant}
        className="justify-end flex absolute top-4 left-73 zoom-shark"
      >
        <img src={arr} alt="arrow" />
      </motion.div>

      <motion.p
        variants={textFade}
        className="font-light text-gray-600 text-[25px] w-[382px] mt-8"
      >
        <a href="mailto:Idowu.daniel@outlook.com">Idowu.daniel@outlook.com</a>
      </motion.p>

      <motion.div
        variants={staggerItem}
        id="contact"
        className="flex gap-8 mt-8 mb-18"
      >
        <a href="https://wa.me/2349121801655">
          <img src={wa} alt="WhatsApp" className="w-[19.75px] h-[19.84px]" />
        </a>
        <a href="http://linkedin.com/in/idowu-daniel-144a17363">
          <img src={link} alt="GitHub" className="w-[19.75px] h-[19.84px]" />
        </a>
        <a href="https://github.com/idowu113910">
          <img src={git} alt="" className="w-[19.75px] h-[19.84px]" />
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
    <div>
      <section
        id="projects"
        className="block md:hidden flex flex-col gap-8 items-center mt-10 md:mt-8 mx-auto py-10"
      >
        {projects.map((project, index) => (
          <ProjectCard project={project} key={project.id} index={index} />
        ))}
      </section>
      6
      <section
        id="about"
        className="block md:hidden mt-20 mx-auto w-[382px] text-center"
      >
        <AboutAnimated />
      </section>
      <div className="mt-18">
        <TechStackAnimated />
        <ContactAnimated />{" "}
        {/* Contact block included here (after tech stack & laptop) */}
      </div>
    </div>
  );
};

export default Selected;
