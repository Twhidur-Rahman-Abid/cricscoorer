import React from "react";
import Heading from "./Heading";
import Image from "next/image";
import player from "../../../public/images/player.webp";
import { GradientBtn } from "../index.mjs";
import * as motion from "motion/react-client";

const JoinCommunity = () => {
  return (
    <section className="mt-20">
      <div className="container grid md:grid-cols-2 md:items-center gap-6 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 150 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <Heading text={"Join Our community!"} />
          <p className="text-xl font-medium mb-15">
            Share your live streams, and stay fans updated on the latest
            sporting events.
          </p>
          <GradientBtn className={"rounded-2xl"}>Start now</GradientBtn>
        </motion.div>
        <div className=" mx-auto md:ml-auto">
          <motion.div
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="relative  w-fit"
          >
            <Image src={player} alt="player" />
            <div className="absolute top-1/2 size-15 rounded-full drop-shadow-[20px_20px_40px_rgba(163,53,215,0.5)] bg-[linear-gradient(121deg,_#FF6FD8_11.94%,_#3813C2_87.45%)]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default JoinCommunity;
