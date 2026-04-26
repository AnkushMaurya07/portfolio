import React from "react";
import { ArrowRight, Link, Github } from "lucide-react";
import { CardContainer } from "./ui/3d-card";
// import NinjaStudio from "../assets/NinjaStudio.avif";

const projects = [
  {
    name: "Famixor",
    description: [
      "Building a secure platform to help families store, organize, and easily access important documents in one place.",
      "Implemented JWT-based authentication and protected routes to ensure secure access and smooth user sessions.",
      "Designed role-based access control (RBAC) to manage permissions for different family members and admins.",
      "Developed document upload and storage features with structured categorization for better organization and retrieval.",
      "Managed application state and routing using Redux Toolkit and React Router for better scalability and navigation.",
      "Structured backend and database schema with scalability in mind, keeping future feature expansion in focus."
    ],
    technologies: "React.js, Django REST Framework, PostgreSQL",
    image: "../assets/NinjaStudio.avif",
    liveURL: "#",
    githubURL: "",
    reverse: false
  }
];

const Projects = () => {
  return (
    <div id="projects" className="z-20" >
      <h3
        className="text-white text-[30px]  font-semibold uppercase text-center mt-10 "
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
          key={index}
          className={`flex ${
            project.reverse ? "flex-row-reverse" : ""
          } justify-evenly my-16 mx-10 items-center`}
          id="project-div"
        >
          <a
            href={project.liveURL}
            target="_blank"
            rel="noreferrer"
            id="project-image"
            className="w-[47%]"
          >
            <CardContainer className="inter-var"><img
              src={project.image}
              alt={project.name}
              className=" rounded-md hover:scale-110 duration-150 "
            /></CardContainer>
          </a>
          <div
            className="text-white text-[16px] w-[42%] mt-8"
            id="project-text"
          >
            <h3 className="text-[32px] font-bold mb-2 " id="Project-heading">
              {project.name}
            </h3>
            <p className="font-bold text-[paleturquoise] text-[16px]">
              Technology used: {project.technologies}
            </p>
            {project.description.map((desc, idx) => (
              <p key={idx} className="flex mt-3 ">
                <ArrowRight className="mr-2" />
                {desc}
              </p>
            ))}
            <br />
            <div
              className="flex justify-between  w-[290px]"
              id="project-buttons"
            >
              <a href={project.liveURL} target="blank">
                <button className="flex items-center bg-white p-1.5 font-semibold text-black rounded-md hover:bg-gray-100 hover:scale-105 duration-200">
                  <Link />
                  Live URL
                </button>
              </a>
              {project.githubURL && (
                <a href={project.githubURL} target="blank">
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
