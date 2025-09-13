import Image from "next/image";
import React from "react";
import obsIcon from "@/public/icon/obs.png";
import vmixIcon from "@/public/icon/vmix.png";
import camerafiIcon from "@/public/icon/camerafi.png";
import prismIcon from "@/public/icon/prism.png";
import * as motion from "motion/react-client";
import { stagger } from "motion";

const marqueeItems = [
  {
    src: obsIcon,
    label: "OBS",
  },
  {
    src: vmixIcon,
    label: "VMix",
  },
  {
    src: camerafiIcon,
    label: "Camera Fi",
  },
  {
    src: prismIcon,
    label: "PRISM",
  },
];

const Marquee = () => {
  return (
    <section className="mb-15 space-y-10">
      <motion.h1 className="text-[8vw] font-extrabold leading-none bg-[linear-gradient(185deg,_#8F4BD3_3.68%,_#1C2340_83.04%)] opacity-[.4] bg-clip-text text-transparent text-center">
        Compatible With
      </motion.h1>
      <div className="grid place-items-center ">
        <div className="container flex justify-between  gap-6 w-fit overflow-x-auto overflow-y-hidden">
          {marqueeItems.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                ease: "easeInOut",
                staggerChildren: 0.5,
              }}
              className="max-w-fit"
              key={index}
            >
              <Image
                src={item.src}
                alt={`${item.label} Icon`}
                className="size-[80px] aspect-square md:size-[180px]"
              />
              <p className="text-center text-lg md:text-2xl font-bold mt-6 text-c-blue-100">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
