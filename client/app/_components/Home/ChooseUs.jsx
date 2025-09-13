import Image from "next/image";
import React from "react";
import img from "../../../public/images/auth.webp";
import { Heading } from "./index.mjs";

import * as motion from "motion/react-client";

const ChooseUsReasons = [
  {
    title: "Real-Time Updates",
    description:
      "Stay in the know with live scores and game information, delivered to you instantly.",
  },
  {
    title: "Customizable",
    description:
      "Change the color according to team color and enhancing the user experience",
  },
  {
    title: "Sleek Design",
    description: `Our modern and sleek design adds a touch of elegance to your live stream, enhancing your viewers' experience.`,
  },
  {
    title: "Easy to Use",
    description:
      "Provide excellent service, earn 5-star reviews, and find more clients.",
  },
];

const ChooseUs = () => {
  return (
    <section className="py-20">
      <div className="container">
        <Heading text={"Why Choose Us"} />
        <div className="grid md:grid-cols-2 gap-10 mt-10 md:mt-20">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          >
            <Image
              src={img}
              alt="cricket"
              className="rounded-[20px] object-cover"
            />
          </motion.div>
          <div className="space-y-10">
            {ChooseUsReasons.map((reason, i) => (
              <Item
                key={i}
                itemNo={i}
                title={reason.title}
                description={reason.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseUs;

function Item({ itemNo, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="flex gap-[33px] items-start"
    >
      <strong className="text-[80px] leading-[80px] bg-[linear-gradient(135deg,#FF6FD8_0%,#3813C2_100%)] bg-clip-text text-transparent">
        {itemNo}
      </strong>
      <div className="">
        <p className="text-[28px] font-bold">{title}</p>
        <p className="text-base text-[#D2D6DB]">{description}</p>
      </div>
    </motion.div>
  );
}
