"use client";

import { useOutsideClick } from "@/app/_hook/useOutsideClick.mjs";
import { useState } from "react";

const MoreBtn = () => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useOutsideClick(() => setIsOpen(false));
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(!isOpen);
  };
  return (
    <div className="relative" ref={ref}>
      <MoreIcon onClick={handleClick} />
      {isOpen && (
        <div className="absolute -bottom-full right-0 bg-primary py-3 px-4 rounded-full border border-[#C6D8FF4F] flex gap-3 items-center">
          <Edit />
          <Delete />
        </div>
      )}
    </div>
  );
};

function MoreIcon({ ...props }) {
  return (
    <button className="cursor-pointer" {...props}>
      <svg
        width={48}
        height={48}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_373_1116)">
          <g clipPath="url(#clip1_373_1116)">
            <path
              d="M23.1668 18.1667C23.1668 18.6269 23.5399 19 24.0002 19C24.4604 19 24.8335 18.6269 24.8335 18.1667C24.8335 17.7065 24.4604 17.3334 24.0002 17.3334C23.5399 17.3334 23.1668 17.7065 23.1668 18.1667Z"
              stroke="#C6D8FF"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M23.1668 24C23.1668 24.4602 23.5399 24.8333 24.0002 24.8333C24.4604 24.8333 24.8335 24.4602 24.8335 24C24.8335 23.5397 24.4604 23.1666 24.0002 23.1666C23.5399 23.1666 23.1668 23.5397 23.1668 24Z"
              stroke="#C6D8FF"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M23.1668 29.8333C23.1668 30.2936 23.5399 30.6667 24.0002 30.6667C24.4604 30.6667 24.8335 30.2936 24.8335 29.8333C24.8335 29.3731 24.4604 29 24.0002 29C23.5399 29 23.1668 29.3731 23.1668 29.8333Z"
              stroke="#C6D8FF"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
        <rect
          x="1.25"
          y="1.25"
          width="45.5"
          height="45.5"
          rx="22.75"
          stroke="#C6D8FF"
          strokeOpacity="0.309804"
          strokeWidth="1.5"
        />
        <defs>
          <clipPath id="clip0_373_1116">
            <rect x={2} y={2} width={44} height={44} rx={22} fill="white" />
          </clipPath>
          <clipPath id="clip1_373_1116">
            <rect
              width={20}
              height={20}
              fill="white"
              transform="translate(14 14)"
            />
          </clipPath>
        </defs>
      </svg>
    </button>
  );
}

function Edit({ ...props }) {
  return (
    <button className="cursor-pointer" {...props}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={20}
        height={20}
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17.3689 16.5354H11.1926C10.7916 16.5354 10.4662 16.8608 10.4662 17.2618C10.4662 17.6628 10.7916 17.9882 11.1926 17.9882H17.3689C17.7698 17.9882 18.0953 17.6628 18.0953 17.2618C18.0953 16.8608 17.7698 16.5354 17.3689 16.5354Z"
          fill="#1FD163"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M7.44939 5.87348C7.5457 5.74538 7.72755 5.71946 7.85582 5.81555L12.8727 9.5738C13.0013 9.67008 13.0273 9.85237 12.9309 9.98079L8.26292 16.1985C7.13943 17.6998 5.44452 18 4.2726 18C3.54621 18 3.02321 17.8838 2.9651 17.8741C2.83919 17.845 2.72297 17.7579 2.65517 17.6416C2.58737 17.5157 0.921516 14.5521 2.78108 12.0823L7.44939 5.87348Z"
          fill="#1FD163"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M14.8004 7.49152L14.1515 8.35421C14.0552 8.48227 13.8734 8.50817 13.7451 8.41209L8.72739 4.65323C8.59916 4.55717 8.57289 4.37545 8.66866 4.24701L9.31861 3.3753C9.98689 2.47458 11.0232 2 12.0692 2C12.7859 2 13.5026 2.22276 14.1225 2.68765C14.8489 3.23971 15.3234 4.04358 15.459 4.94431C15.5849 5.85472 15.3525 6.75545 14.8004 7.49152Z"
          fill="#1FD163"
        />
      </svg>
    </button>
  );
}

function Delete({ ...props }) {
  return (
    <button className="cursor-pointer" {...props}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={20}
        height={20}
        viewBox="0 0 20 20"
        fill="none"
      >
        <mask
          id="mask0_195_1572"
          style={{ maskType: "luminance" }}
          maskUnits="userSpaceOnUse"
          x={2}
          y={1}
          width={16}
          height={18}
        >
          <path
            d="M3.3335 4.58337H16.6668M7.50016 2.08337H12.5002"
            stroke="white"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 7.08337H15V16.6667C15 16.9982 14.8683 17.3162 14.6339 17.5506C14.3995 17.785 14.0815 17.9167 13.75 17.9167H6.25C5.91848 17.9167 5.60054 17.785 5.36612 17.5506C5.1317 17.3162 5 16.9982 5 16.6667V7.08337Z"
            fill="white"
            stroke="white"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path
            d="M8.3335 10.4167L11.6668 13.7501M11.6668 10.4167L8.3335 13.7501"
            stroke="black"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
        <g mask="url(#mask0_195_1572)">
          <path d="M0 0H20V20H0V0Z" fill="#F34150" />
        </g>
      </svg>
    </button>
  );
}

export default MoreBtn;
