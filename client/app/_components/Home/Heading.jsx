import React from "react";
import * as motion from "motion/react-client";

const Heading = ({ className, text }) => {
  return (
    <motion.h1
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className={`text-[54px] font-bold capitalize ${className} `}
    >
      {text}
    </motion.h1>
  );
};

export default Heading;
