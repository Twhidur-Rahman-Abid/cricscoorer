import Image from "next/image";
import React from "react";
import img from "../../../public/images/howToUse.webp";
import * as motion from "motion/react-client";
import ScrollScaleBox from "./ClientAnimation";

const useCases = [
  "Create Tournament and Match",
  "Get Link of Scoreboard",
  "Add Link To Your Streaming App",
  "Enjoy The Fast Updates with Animations 🎉",
];

const HowtoUse = () => {
  return (
    <section>
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="text-[54px] font-bold text-center"
        >
          How to Use
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut", delay: 0.2 }}
          className="container flex gap-6 flex-wrap md:justify-center my-10"
        >
          {useCases.map((useCase, i) => (
            <UseCase key={i} title={useCase} />
          ))}
        </motion.div>
        {/* <motion.div
          initial={{ scale: 0.3 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="relative"
        > */}
        <ScrollScaleBox>
          <Image src={img} alt="how to use" className="mx-auto" />
        </ScrollScaleBox>
        {/* </motion.div> */}
      </div>
    </section>
  );
};

export default HowtoUse;

function UseCase({ title }) {
  return (
    <div className="flex gap-2.5 items-center">
      <MarkIcon />
      <p className="text-lg font-medium text-[#D2D6DB]">{title}</p>
    </div>
  );
}

function MarkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={26}
      height={26}
      viewBox="0 0 26 26"
      fill="none"
    >
      <mask
        id="mask0_25_75"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={26}
        height={26}
      >
        <path
          d="M13 25C14.5761 25.0019 16.1371 24.6924 17.5933 24.0892C19.0495 23.4861 20.3721 22.6011 21.4852 21.4852C22.6011 20.3721 23.4861 19.0495 24.0892 17.5933C24.6924 16.1371 25.0019 14.5761 25 13C25.0019 11.4239 24.6924 9.86286 24.0892 8.4067C23.4861 6.95054 22.6011 5.62791 21.4852 4.51481C20.3721 3.3989 19.0495 2.51394 17.5933 1.91076C16.1371 1.30758 14.5761 0.998066 13 1.00001C11.4239 0.998066 9.86286 1.30758 8.4067 1.91076C6.95054 2.51394 5.62791 3.3989 4.51481 4.51481C3.3989 5.62791 2.51394 6.95054 1.91076 8.4067C1.30758 9.86286 0.998066 11.4239 1.00001 13C0.998066 14.5761 1.30758 16.1371 1.91076 17.5933C2.51394 19.0495 3.3989 20.3721 4.51481 21.4852C5.62791 22.6011 6.95054 23.4861 8.4067 24.0892C9.86286 24.6924 11.4239 25.0019 13 25Z"
          fill="white"
          stroke="white"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path
          d="M8.20001 12.9999L11.8 16.5999L19 9.3999"
          stroke="black"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </mask>
      <g mask="url(#mask0_25_75)">
        <path
          d="M-0.200012 13C-0.200012 5.70989 5.70983 -0.199951 13 -0.199951C20.2901 -0.199951 26.2 5.70989 26.2 13C26.2 20.2902 20.2901 26.2 13 26.2C5.70983 26.2 -0.200012 20.2902 -0.200012 13Z"
          fill="url(#paint0_linear_25_75)"
        />
      </g>
      <defs>
        <linearGradient
          id="paint0_linear_25_75"
          x1="-0.200012"
          y1="-0.199951"
          x2="26.2"
          y2="26.2"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF6FD8" />
          <stop offset={1} stopColor="#3813C2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
