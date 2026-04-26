"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export const BackgroundBeams = React.memo(
  ({ className }) => {
    // Updated paths array with a new pattern
    const paths = [
      "M0 0C100 100 200 100 300 0C400 -100 500 -100 600 0C700 100 800 100 900 0",
      "M0 50C100 150 200 150 300 50C400 -50 500 -50 600 50C700 150 800 150 900 50",
      "M0 100C100 200 200 200 300 100C400 0 500 0 600 100C700 200 800 200 900 100",
      "M0 150C100 250 200 250 300 150C400 50 500 50 600 150C700 250 800 250 900 150",
      "M0 200C100 300 200 300 300 200C400 100 500 100 600 200C700 300 800 300 900 200",
      "M0 250C100 350 200 350 300 250C400 150 500 150 600 250C700 350 800 350 900 250",
      "M0 300C100 400 200 400 300 300C400 200 500 200 600 300C700 400 800 400 900 300",
      "M0 350C100 450 200 450 300 350C400 250 500 250 600 350C700 450 800 450 900 350",
      "M0 400C100 500 200 500 300 400C400 300 500 300 600 400C700 500 800 500 900 400",
      "M0 450C100 550 200 550 300 450C400 350 500 350 600 450C700 550 800 550 900 450"
    ];

    return (
      <div
        className={cn(
          "fixed h-full w-full inset-0  [mask-size:40px] [mask-repeat:no-repeat] flex items-center justify-center",
          className
        )}
      >
        <svg
          className=" z-0 h-full w-full pointer-events-none absolute "
          width="100%"
          height="100%"
          viewBox="0 0 696 316"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {paths.map((path, index) => (
            <motion.path
              key={`path-` + index}
              d={path}
              stroke={`url(#linearGradient-${index})`}
              strokeOpacity="0.4"
              strokeWidth="0.5"
            ></motion.path>
          ))}
          <defs>
            {paths.map((path, index) => (
              <motion.linearGradient
                id={`linearGradient-${index}`}
                key={`gradient-${index}`}
                initial={{
                  x1: "0%",
                  x2: "0%",
                  y1: "0%",
                  y2: "0%",
                }}
                animate={{
                  x1: ["0%", "100%"],
                  x2: ["0%", "95%"],
                  y1: ["0%", "100%"],
                  y2: ["0%", `${93 + Math.random() * 8}%`],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: Math.random() * 10,
                }}
              >
                <stop stopColor="#18CCFC" stopOpacity="0"></stop>
                <stop stopColor="#18CCFC"></stop>
                <stop offset="32.5%" stopColor="#6344F5"></stop>
                <stop offset="100%" stopColor="#AE48FF" stopOpacity="0"></stop>
              </motion.linearGradient>
            ))}
          </defs>
        </svg>
      </div>
    );
  }
);

BackgroundBeams.displayName = "BackgroundBeams";
