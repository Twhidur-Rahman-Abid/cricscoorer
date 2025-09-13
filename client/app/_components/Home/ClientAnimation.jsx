"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function ScrollScaleBox({ children }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end 20%"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 1]);

  return (
    <motion.div ref={ref} style={{ scale }}>
      {children}
    </motion.div>
  );
}
