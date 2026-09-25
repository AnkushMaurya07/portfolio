import React from "react";
import ProfileImg from "../assets/ankush_.avif";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { Download } from "lucide-react";
import { BackgroundGradient } from "./ui/background-gradient";

const RESUME_URL =
  "https://drive.google.com/file/d/1W4whNZRt84fwPUNDyxNLSlUUzjSvRQOu/view?usp=drive_link";

const Home = () => {
  const [text] = useTypewriter({
    words: [
      "Full-Stack Developer",
      "React.js Engineer",
      "Frontend-Focused Developer",
    ],
    loop: {},
    typeSpeed: 80,
    deleteSpeed: 50,
  });

  return (
    <section
      className="relative z-20 min-h-[100svh] flex items-center pt-28 pb-10 px-5 sm:px-10 lg:px-16"
      id="home"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12">
        <div className="text-white w-full lg:w-[52%] text-center lg:text-left">
          <h1
            className="text-[32px] sm:text-[40px] lg:text-[45px] font-semibold text-[#ff0044]"
            id="greeting"
          >
            Hello!
          </h1>
          <h2
            className="font-bold text-[24px] sm:text-[32px] lg:text-[38px]"
            id="Name"
          >
            I'm Ankush Maurya
          </h2>
          <h3
            className="text-[18px] sm:text-[24px] lg:text-[30px] text-[paleturquoise]"
            id="profile"
          >
            A{" "}
            <span
              className="text-[18px] sm:text-[24px] lg:text-[30px] text-[paleturquoise]"
              id="typewriter"
            >
              {text}
            </span>
            <span>
              <Cursor />
            </span>
          </h3>

          <p
            className="text-[14px] sm:text-[16px] lg:text-[18px] my-4 text-[lightgray] max-w-xl mx-auto lg:mx-0"
            id="about-me"
          >
            Full-Stack Developer with strong frontend expertise, focused on building
            production-ready web applications using React.js, TypeScript, Redux,
            Django, PostgreSQL, and modern deployment workflows. I enjoy taking
            ideas from product requirements to scalable interfaces, API integration,
            database design, and deployment in real-world business environments.
          </p>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex hover:cursor-pointer z-10"
          >

            <div
              className="inline-flex h-12 min-w-[200px] animate-shimmer items-center justify-center rounded-lg border border-white/25 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
              id="download-btn"
            >
              View Resume
              <Download className="ml-2 h-5 w-5 shrink-0" id="download-icon" />
            </div>
          </a>
        </div>
        <div
          className="relative shrink-0 w-[210px] sm:w-[250px] md:w-[280px] lg:w-[300px]"
          id="hero-img"
        >
          <BackgroundGradient className="rounded-[15px] max-w-sm overflow-hidden bg-white dark:bg-zinc-900">
            <img
              src={ProfileImg}
              alt="Profile img"
              className="w-full rounded-lg"
            />
          </BackgroundGradient>
        </div>
      </div>
    </section>
  );
};

export default Home;
