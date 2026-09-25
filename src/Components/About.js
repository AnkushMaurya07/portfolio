import React from "react";
import memoji from "../assets/memoji.webp";
import { Linkedin, Github } from "lucide-react";
import { LinkPreview } from "./ui/link-preview";
import { CardContainer } from "./ui/3d-card";
// import { Meteors } from "./ui/meteors";

const About = () => {
  return (
    <div className="flex flex-col z-20 items-center justify-center mt-8 mb-14 px-5 sm:px-8 sm:mb-2 " id="about">
      <h6 className="text-white text-[15px] font-semibold uppercase text-center  ">
        Get to know
      </h6>
      <h3
        className="text-white text-[30px] font-semibold uppercase text-center "
        id="heading"
      >
        About Me
      </h3>
      <div className="flex flex-col lg:flex-row items-center justify-evenly w-full max-w-6xl" id="about-div">
      <CardContainer className="inter-var"><img src={memoji} alt="memoji" className="h-[230px] sm:h-[300px] lg:h-[400px]" id="memoji" /></CardContainer>
        <div
          className="text-white text-[15px] sm:text-[17px] w-full lg:w-[50%] mt-4 lg:mt-[60px] text-center lg:text-left px-1"
          id="about-text"
        >
          <p>
            I am Ankush Maurya, a Full-Stack Developer with around 2 years of professional experience building production web applications. My core strength lies in frontend engineering with React.js, TypeScript, JavaScript, Redux, and modern UI architecture, while my backend exposure includes Python, Django, Django REST Framework, REST APIs, PostgreSQL, and deployment workflows on AWS and Linux-based infrastructure.
          </p>
          <br />
          <p>
            I have worked on ERP and e-commerce products, built scalable interfaces for business workflows, integrated APIs, implemented authentication and role-based access, optimized frontend performance, and supported deployments in production environments. My work spans the full application stack, with a strong focus on clean architecture, maintainability, and user experience.
          </p>
          <br />
          <p>
            I hold a Bachelor of Technology in Electrical Engineering from Bhilai Institute of Technology, Durg with a CGPA of 7.9 (2018-2022).
          </p>
          <h3
            className="text-[30px] font-semibold text-[paleturquoise]"
            id="lets-connect"
          >
            Lets Connect!
          </h3>
          <div className="flex justify-center lg:justify-between text-white items-center w-[200px] mt-6 mx-auto lg:mx-0 ">
            <LinkPreview url="https://www.linkedin.com/in/ankush-maurya-88342816a/">
              <a
                href="https://www.linkedin.com/in/ankush-maurya-88342816a/"
                target="_blank"
                rel="noreferrer"
              >
                <button className="hover:scale-125 text-white duration-200">
                  <Linkedin className="icons text-white" />
                </button>
              </a>
            </LinkPreview>
            <LinkPreview url="https://github.com/AnkushMaurya07">
              <a href="https://github.com/AnkushMaurya07" target="_blank" rel="noreferrer">
                <button className="hover:scale-125 text-white duration-200">
                  <Github className="icons text-white" />
                </button>
              </a>
            </LinkPreview>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
