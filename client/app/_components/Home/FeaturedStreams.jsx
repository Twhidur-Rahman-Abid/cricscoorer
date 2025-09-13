"use client";
import React, { useRef } from "react";
import { Heading } from "./index.mjs";
import { motion } from "motion/react";

const FeaturedStreams = () => {
  const containerRef = useRef(null);

  const getChildWidth = () => {
    if (!containerRef.current) return 300;
    const firstChild = containerRef.current.children[0];
    if (!firstChild) return 300;
    return firstChild.getBoundingClientRect().width + 40; // gap-10 = 40px
  };

  const scrollLeft = () => {
    const childWidth = getChildWidth();
    containerRef.current.scrollBy({ left: -childWidth, behavior: "smooth" });
  };

  const scrollRight = () => {
    const childWidth = getChildWidth();
    containerRef.current.scrollBy({ left: childWidth, behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-optional w-full overflow-hidden">
      <div className="container">
        <Heading className={"text-center"} text={"Featured Streams"} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="flex flex-col md:flex-row gap-2 items-center w-fit mx-auto mt-10"
      >
        <Arrow className={" hidden md:block"} onClick={scrollLeft} />
        <div
          ref={containerRef}
          className="container flex gap-10 overflow-x-scroll no-scrollbar"
        >
          <div className="min-w-full md:min-w-[70%] xl:min-w-[40%]">
            <iframe
              width="100%"
              className="aspect-[25/16] rounded-[40px]"
              src="https://www.youtube.com/embed/7KZS0syLrUo?si=_Qr9Y_fEuCZU8yT5&amp;controls=0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          <div className="min-w-full md:min-w-[70%] xl:min-w-[40%]">
            <iframe
              width="100%"
              className="aspect-[25/16] rounded-[40px]"
              src="https://www.youtube.com/embed/7KZS0syLrUo?si=_Qr9Y_fEuCZU8yT5&amp;controls=0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          <div className="min-w-full md:min-w-[70%] xl:min-w-[40%]">
            <iframe
              width="100%"
              className="aspect-[25/16] rounded-[40px]"
              src="https://www.youtube.com/embed/7KZS0syLrUo?si=_Qr9Y_fEuCZU8yT5&amp;controls=0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          <div className="min-w-full md:min-w-[70%] xl:min-w-[40%]">
            <iframe
              width="100%"
              className="aspect-[25/16] rounded-[40px]"
              src="https://www.youtube.com/embed/7KZS0syLrUo?si=_Qr9Y_fEuCZU8yT5&amp;controls=0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          <div className="min-w-full md:min-w-[70%] xl:min-w-[40%]">
            <iframe
              width="100%"
              className="aspect-[25/16] rounded-[40px]"
              src="https://www.youtube.com/embed/7KZS0syLrUo?si=_Qr9Y_fEuCZU8yT5&amp;controls=0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        <Arrow className={"hidden md:block rotate-180"} onClick={scrollRight} />

        <div className="flex md:hidden gap-6 mt-6">
          <Arrow onClick={scrollLeft} />
          <Arrow className={"rotate-180"} onClick={scrollRight} />
        </div>
      </motion.div>
    </section>
  );
};

export default FeaturedStreams;

function Arrow({ className, ...props }) {
  return (
    <button
      className={`cursor-pointer hover:scale-110 active:scale-90 duration-300 transition-all ${className}`}
      {...props}
    >
      <svg
        className={`max-w-[70px] max-h-[70px] w-[3.5vw] `}
        viewBox="0 0 70 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="-0.5"
          y="0.5"
          width={69}
          height={69}
          rx="34.5"
          transform="matrix(-1 0 0 1 69 0)"
          stroke="#C6D8FF"
        />
        <path
          d="M38 41L32 35L38 29"
          stroke="#C6D8FF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
