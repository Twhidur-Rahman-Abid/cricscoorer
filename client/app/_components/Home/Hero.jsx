"use client";

import React, { useRef } from "react";
import stadium from "../../../public/images/stadium.webp";
import score from "../../../public/images/score-board.webp";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { GradientBtn } from "../index.mjs";
import { Button } from "../common/Button";

const moveUpVariant = {
  initial: { opacity: 0, y: 100 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 0.7,
    ease: "easeInOut",
  },
};

const Hero = () => {
  const ref = useRef(null);

  // scroll progress for score image
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"], // adjust for effect
  });

  // score image vertical movement (parallax)
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <div className="grid relative mb-[100px] md:mb-[200px]">
      <Image
        src={stadium}
        className="min-h-[80vh] h-full w-full object-cover"
        alt="stadium"
      />

      <div className="absolute inset-0 bg-[radial-gradient(71.69%_62.42%_at_50.6%_47.7%,rgba(21,26,48,0)_0%,#151A30_100%)]" />

      <div className="absolute  top-10 w-full z-10">
        <div className=" container    text-center">
          <motion.h1
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: "easeInOut",
              staggerChildren: 0.5,
            }}
            className="text-[clamp(42px,_5vw,_82px)] font-bold leading-none bg-[linear-gradient(178deg,_#FFF_54.61%,_#928B8B_83.29%)] bg-clip-text text-transparent"
          >
            The Ultimate Cricket
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: "easeInOut",
              staggerChildren: 0.5,
            }}
            className="text-[clamp(42px,_5vw,_82px)] mt-3.5 font-bold leading-none bg-[linear-gradient(178deg,_#FFF_54.61%,_#928B8B_83.29%)] bg-clip-text text-transparent"
          >
            Scoreboard
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: "easeInOut",
              staggerChildren: 0.5,
            }}
            className="my-8 text-[28px]"
          >
            — For Live Telecasts
          </motion.p>

          <div className="flex gap-6 items-center justify-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                ease: "easeInOut",
                staggerChildren: 0.5,
              }}
            >
              <GradientBtn>Try it for free</GradientBtn>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                ease: "easeInOut",
                staggerChildren: 0.5,
              }}
            >
              <Button
                className={"bg-white   hover:bg-white gradient-border border-0"}
              >
                <span className="bg-[linear-gradient(121deg,_#FF6FD8_11.94%,_#3813C2_87.45%)] text-transparent bg-clip-text ">
                  Get Premium
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <div
        ref={ref}
        className="absolute bottom-[20%] translate-y-full  w-full left-1/2 -translate-x-1/2"
      >
        <motion.div initial={{ y: 0 }} style={{ y }}>
          <Image src={score} alt="score" className="container" />
        </motion.div>

        <div className="absolute bottom-0 h-[719px] w-full bg-[linear-gradient(179deg,_rgba(21,26,48,0.00)_34.82%,_#151A30_97.73%)]" />
      </div>
    </div>
  );
};

export default Hero;
