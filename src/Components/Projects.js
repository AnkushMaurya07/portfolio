import React from "react";
import { ArrowRight, Link, Github } from "lucide-react";
import { CardContainer } from "./ui/3d-card";
import kanhaiyaImg from "../assets/kanhaiya.png";
import holidayImg from "../assets/holiday_international.png";
import blogxyImg from "../assets/blogxy.png";
import devgraphImg from "../assets/devgraph.png";
import localhostAssistantImg from "../assets/localhost-assistant.png";

const projects = [
  {
    name: "devgraph",
    description: [
      "A developer-focused graph visualization tool to explore project structure, dependencies, and contribution history.",
      "Interactive UI for filtering, zooming, and inspecting nodes representing files, modules, and contributors.",
      "Supports importing repository data and generating dynamic dependency graphs to aid refactoring and onboarding.",
    ],
    technologies: "React.js, D3.js, Tailwind CSS",
    image: devgraphImg,
    liveURL: "https://devgraph-blue.vercel.app/",
    githubURL: "https://github.com/AnkushMaurya07/devgraph",
    reverse: false,
  },
  {
    name: "BlogXy",
    description: [
      "Developed a social blogging platform where users can create, share, and explore blogs while connecting and messaging friends.",
      "Implemented secure JWT-based authentication and protected routes for seamless and secure user access.",
      "Built real-time style messaging and friend interaction features to enhance user engagement and communication.",
      "Structured backend APIs and PostgreSQL database schema with scalability and performance optimization in mind.",
    ],
    technologies: "React.js, Redux, Three.js, PostgreSQL",
    image: blogxyImg,
    liveURL: "https://blogxy.in",
    githubURL: "https://github.com/AnkushMaurya07/blogixy-frontend",
    reverse: false,
  },
  {
    name: "Kanhaiya Caterers",
    description: [
      "Built a responsive catering business website showcasing services, menus, and contact options for clients in Raipur, Chhattisgarh.",
      "Designed a clean, mobile-friendly UI to help visitors explore offerings and reach out for bookings quickly.",
      "Optimized layout and navigation for better readability and a smooth browsing experience across devices.",
    ],
    technologies: "React.js, Tailwind CSS",
    image: kanhaiyaImg,
    liveURL: "https://www.kanhaiyacaterers.co.in/",
    githubURL: "",
    reverse: false,
  },
  {
    name: "TechCherry Holidays",
    description: [
      "Developed a holiday booking website for exploring and planning travel packages with an engaging, modern interface.",
      "Implemented responsive layouts and interactive UI components for a smooth user experience on all screen sizes.",
      "Deployed the application on Vercel for fast, reliable access to live holiday listings and details.",
    ],
    technologies: "React.js, Tailwind CSS",
    image: holidayImg,
    liveURL: "https://holiday-website-five.vercel.app/",
    githubURL: "",
    reverse: true,
  },
  {
    name: "LocalHost Assistant",
    description: [
      "Built a privacy-first local AI workspace with Next.js, TypeScript, and feature-based architecture.",
      "Integrated Ollama proxy API routes for streaming chat and embeddings while keeping user data on-device.",
      "Implemented LanceDB vector storage and semantic search with Dexie/IndexedDB persistence for conversations and settings.",
      "Created document ingestion pipelines for PDF, DOCX, and TXT parsing, chunking, embedding, and RAG Q&A.",
    ],
    technologies: "Next.js, TypeScript, Ollama, Cursor, Claude, Copilot, LanceDB, ShadCN UI, Dexie, IndexedDB",
    image: localhostAssistantImg,
    liveURL: "",
    githubURL: "https://github.com/AnkushMaurya07/the-localhost-assistant",
    reverse: true,
  },
];

const ProjectImage = ({ project }) => {
  const content = project.image ? (
    <img
      src={project.image}
      alt={project.name}
      className="rounded-md hover:scale-110 duration-150 w-full"
    />
  ) : (
    <div className="w-full h-[280px] rounded-md bg-gray-800/80 border border-dashed border-gray-600 flex flex-col items-center justify-center text-center px-6">
      <p className="text-[paleturquoise] font-semibold text-lg">{project.name}</p>
      <p className="text-gray-400 text-sm mt-2">Project screenshot coming soon</p>
    </div>
  );

  return project.liveURL ? (
    <a href={project.liveURL} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
};

const Projects = () => {
  return (
    <div id="projects" className="z-20">
      <h3
        className="text-white text-[30px] font-semibold uppercase text-center mt-10"
        id="heading"
      >
        Projects
      </h3>
      <p
        className="text-[20px] font-semibold text-center mt-2 text-[paleturquoise]"
        id="exp-line"
      >
        Check out some of my work right here
      </p>

      {projects.map((project, index) => (
        <div
          key={project.name}
          className={`flex flex-col lg:flex-row ${
            project.reverse ? "lg:flex-row-reverse" : ""
          } justify-evenly my-10 sm:my-16 mx-4 sm:mx-10 items-center`}
          id="project-div"
        >
          <div id="project-image" className="w-full max-w-xl lg:w-[47%]">
            <CardContainer className="inter-var">
              <ProjectImage project={project} />
            </CardContainer>
          </div>
          <div className="text-white text-[15px] sm:text-[16px] w-full lg:w-[42%] mt-6 lg:mt-8 px-1" id="project-text">
            <h3 className="text-[32px] font-bold mb-2" id="Project-heading">
              {project.name}
            </h3>
            <p className="font-bold text-[paleturquoise] text-[16px]">
              Technology used: {project.technologies}
            </p>
            {project.description.map((desc, idx) => (
              <p key={idx} className="flex mt-3">
                <ArrowRight className="mr-2 shrink-0" />
                {desc}
              </p>
            ))}
            <br />
            <div className="flex flex-wrap gap-3 justify-center sm:justify-between w-full sm:w-[290px]" id="project-buttons">
              {project.liveURL && (
                <a href={project.liveURL} target="_blank" rel="noreferrer">
                  <button className="flex items-center bg-white p-1.5 font-semibold text-black rounded-md hover:bg-gray-100 hover:scale-105 duration-200">
                    <Link />
                    Live URL
                  </button>
                </a>
              )}
              {project.githubURL && (
                <a href={project.githubURL} target="_blank" rel="noreferrer">
                  <button className="flex items-center bg-white font-semibold p-1.5 text-black rounded-md hover:bg-gray-100 hover:scale-105 duration-200">
                    <Github />
                    GitHub Link
                  </button>
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;
