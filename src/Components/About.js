import React from "react";
import memoji from "../assets/memoji.webp";
import { Linkedin, Github, Instagram, Twitter } from "lucide-react";
import { LinkPreview } from "./ui/link-preview";
import { CardContainer } from "./ui/3d-card";
// import { Meteors } from "./ui/meteors";

const About = () => {
  return (
    <div className="flex flex-col z-20 items-center justify-center mt-8 mb-14 sm:mb-2 " id="about">
      <h6 className="text-white text-[15px] font-semibold uppercase text-center  ">
        Get to know
      </h6>
      <h3
        className="text-white text-[30px] font-semibold uppercase text-center "
        id="heading"
      >
        About Me
      </h3>
      <div className="flex  items-center justify-evenly " id="about-div">
      <CardContainer className="inter-var"><img src={memoji} alt="memoji" className="h-[400px]" id="memoji" /></CardContainer>
        <div
          className="text-white text-[17px] w-[50%]  mt-[60px] "
          id="about-text"
        >
          <p>
          Focused on building visually appealing, responsive, and high-performance web applications with expertise in React.js, JavaScript, and Tailwind CSS. Strong attention to detail ensures seamless user experiences across devices, prioritizing both functionality and design. Experienced in developing custom websites for clients, with a deep understanding of optimizing UI/UX and managing frontend workflows efficiently. Dedicated to continuous improvement and staying current with modern frontend technologies and best practices.


          </p>
          <br />
          <p>
            I focus on user experience, customizing every part of the website
            for seamless interaction. My
            curiosity fuels my drive to learn and grow in technology.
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
          <div className="flex justify-between text-white items-center w-[200px] mt-6 ">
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
            <LinkPreview url="https://twitter.com/ankush_atom">
              <a href="https://twitter.com/ankush_atom" target="_blank" rel="noreferrer">
                <button className="hover:scale-125 text-white duration-200">
                  <Twitter className="icons text-white" />
                </button>
              </a>
            </LinkPreview>
            <LinkPreview url="https://www.instagram.com/_thisguyisnuts/">
              <a
                href="https://www.instagram.com/_thisguyisnuts/"
                target="_blank"
                rel="noreferrer"
              >
                <button className="hover:scale-125 text-white duration-200">
                  <Instagram className="icons text-white" />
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
