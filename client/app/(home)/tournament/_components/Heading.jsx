import Link from "next/link";
import React from "react";

const Heading = ({
  children,
  backUrl = "/tournament",
  title = "Tournaments",
}) => {
  return (
    <div className="my-9 pb-6 border-b border-stock flex flex-wrap gap-6 justify-between items-center ">
      <div className="flex items-center gap-6">
        <Link href={backUrl}>
          <svg
            width={52}
            height={52}
            viewBox="0 0 52 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="0.5"
              y="0.5"
              width={51}
              height={51}
              rx="25.5"
              fill="#222B45"
            />
            <rect
              x="0.5"
              y="0.5"
              width={51}
              height={51}
              rx="25.5"
              stroke="#343B4F"
            />
            <path
              d="M28 22L24 26L28 30"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <p className="text-3xl font-bold capitalize">{title}</p>
      </div>
      <div className="flex gap-6 flex-wrap uppercase">{children}</div>
    </div>
  );
};

export default Heading;
