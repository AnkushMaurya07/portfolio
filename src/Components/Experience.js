import React from "react";
import { motion } from "framer-motion";
import { AiFillHtml5, AiFillGithub } from "react-icons/ai";
import { SiCss3, SiRedux, SiTailwindcss, SiBootstrap, SiMui } from "react-icons/si";
import { BiLogoJavascript, BiLogoTypescript, BiBot } from "react-icons/bi";
import { FaReact, FaDatabase } from "react-icons/fa";
import { BsGit } from "react-icons/bs";
import { MdSearch, MdStorage } from "react-icons/md";
import { LampContainer } from "./ui/lamp";
import yobisysImg from "../assets/yobisys.png";
import techcherryImg from "../assets/techcherry.png";

const technologies = [
  { Icon: AiFillHtml5, name: "HTML", color: "#E74625" },
  { Icon: SiCss3, name: "CSS", color: "#3057EC" },
  { Icon: BiLogoJavascript, name: "JavaScript", color: "#F5DD1B" },
  { Icon: FaReact, name: "React.js", color: "#50A6BD" },
  { Icon: BiLogoTypescript, name: "TypeScript", color: "#2F74C0" },
  { Icon: SiMui, name: "Material UI", color: "#007FFF" },
  { Icon: SiRedux, name: "Redux", color: "#684CB2" },
  { Icon: SiTailwindcss, name: "Tailwind CSS", color: "#42A7B1" },
  { Icon: SiBootstrap, name: "Bootstrap", color: "#543C7A" },
  { Icon: BsGit, name: "Git", color: "#EE5032" },
  { Icon: AiFillGithub, name: "GitHub", color: "darkgray" },
  { Icon: BiBot, name: "Ollama", color: "#00D084" },
  { Icon: MdSearch, name: "RAG", color: "#FF6B6B" },
  { Icon: MdStorage, name: "LanceDB", color: "#4285F4" },
  { Icon: FaDatabase, name: "Vector Search", color: "#9C27B0" },
];
// Animation variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.2,
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};

const Experience = () => {
  return (
    <div id="experience" className="h-full z-20">
      <div className="mb-4">
        <h3 className="text-white text-[30px] font-semibold uppercase text-center mt-[100px]" id="heading">
          Work Experience
        </h3>

        <div className="mt-6 max-w-4xl mx-auto space-y-12 px-4">
          {/* Yobisys Experience */}
          <motion.div
            className="bg-gray-800/50 p-6 rounded-lg border border-gray-700"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4"
              variants={itemVariants}
            >
              <div className="flex items-center gap-4">
                <img
                  src={yobisysImg}
                  className="w-[40px] h-[40px] shrink-0"
                  alt="company-logo"
                />
                <div>
                  <h4 className="text-white text-[18px] sm:text-[24px] font-semibold">Yobisys Software Solutions Pvt. Ltd.</h4>
                  <p className="text-[paleturquoise] text-[14px] sm:text-[16px]">Software Development Engineer</p>
                </div>
              </div>
              <p className="text-white text-[14px] sm:text-[18px] font-medium">(July, 2024 - May, 2026)</p>
            </motion.div>

            <motion.ul
              className="text-white text-[14px] sm:text-[16px] space-y-3 ml-0 sm:ml-16"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>
                  Engineered and maintained enterprise-grade ERP and e-commerce platforms using React.js, TypeScript, Redux Toolkit, and REST APIs, delivering scalable frontend solutions for customer management, workflow automation, and business operations.
                </span>
              </motion.li>

              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>
                  Owned features throughout the complete software development lifecycle, including requirement analysis, technical design, implementation, testing, deployment, and continuous enhancements within Agile development cycles.
                </span>
              </motion.li>

              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>
                  Partnered with product managers, business stakeholders, UI/UX designers, backend engineers, and cross-functional teams to plan features, conduct client demonstrations, and deliver production-ready solutions aligned with business objectives.
                </span>
              </motion.li>

              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>
                  Designed and delivered enquiry, quotation, customer management, follow-up, and workflow automation modules processing 100+ monthly enquiries, reducing manual operational effort by approximately 35%.
                </span>
              </motion.li>

              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>
                  Designed reusable component architecture, implemented custom React Hooks, and built scalable state management patterns using Redux Toolkit, improving maintainability and reducing unnecessary component re-renders by approximately 25%.
                </span>
              </motion.li>

              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>
                  Implemented secure JWT authentication, Role-Based Access Control (RBAC), protected routing, and role-specific workflows across multiple ERP user roles.
                </span>
              </motion.li>

              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>
                  Troubleshot and resolved frontend issues across browsers and devices while optimizing rendering performance, API interactions, and application responsiveness to improve overall user experience.
                </span>
              </motion.li>

              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>
                  Built responsive React.js applications during internship projects by developing reusable UI components, integrating REST APIs, and delivering maintainable frontend solutions for client projects.
                </span>
              </motion.li>
            </motion.ul>

          </motion.div>

          {/* TechCherry Experience */}
          <motion.div
            className="bg-gray-800/50 p-6 rounded-lg border border-gray-700"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4"
              variants={itemVariants}
            >
              <div className="flex items-center gap-4">
                <img
                  src={techcherryImg}
                  className="w-[40px] h-[40px] shrink-0"
                  alt="company-logo"
                />
                <div>
                  <h4 className="text-white text-[18px] sm:text-[24px] font-semibold">TechCherry Software Consultancy Services Pvt. Ltd.</h4>
                  <p className="text-[paleturquoise] text-[14px] sm:text-[16px]">Software Development Engineer Intern</p>
                </div>
              </div>
              <p className="text-white text-[14px] sm:text-[18px] font-medium">(May, 2024 - July, 2024)</p>
            </motion.div>

            <motion.ul
              className="text-white text-[14px] sm:text-[16px] space-y-3 ml-0 sm:ml-16"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>Collaborated with cross-functional teams to design and implement end-to-end user flows.</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>Developed responsive frontend modules using React.js.</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>Built dynamic forms and optimized user interaction flows.</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>Integrated REST APIs using Axios.</span>
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-start gap-2">
                <span className="text-[paleturquoise] mt-1">•</span>
                <span>Debugged issues and delivered features within deadlines.</span>
              </motion.li>
            </motion.ul>
          </motion.div>
        </div>
      </div>

      <LampContainer className={"pt-[280px] sm:pt-[400px] lg:pt-[530px] min-h-[240px] sm:h-[300px]"}>
        <h3 className="text-white text-[30px] font-semibold uppercase text-center mt-[80px]" id="heading">
          Tech Stack
        </h3>
        <p className="text-[20px] font-semibold text-center mt-2 text-[paleturquoise]" id="exp-line">
          These are the technologies I've worked with
        </p>
        <div className="flex flex-wrap items-center justify-center m-10" id="buttons">
          {technologies.map((tech, index) => (
            <div
              key={index}
              id="tech-button"
              className="hover:bg-white gap-1 hover:text-black hover:scale-110 duration-200 flex items-center p-1.5 px-2 m-2 font-semibold rounded-md bg-gray-900 text-white"
            >
              <tech.Icon size={28} color={tech.color} id="icon" />
              {tech.name}
            </div>
          ))}
        </div>
      </LampContainer>
    </div>
  );
};

export default Experience;
