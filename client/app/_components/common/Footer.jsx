import React from "react";
import logo from "../../../public/images/white-logo.svg";
import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, LinkedInIcon } from "../Svg";

const Footer = () => {
  return (
    <footer className="w-full  bg-[radial-gradient(83.37%_166.32%_at_49.4%_-66.32%,rgba(255,89,210,0.8)_0%,rgba(25,7,89,0.8)_100%)]">
      <div className="container">
        <div className="flex flex-col lg:flex-row  py-[60px] gap-[60] xl:gap-[100px]">
          <div>
            <Image src={logo} alt="logo" />
            <p className="mt-6">
              The Ultimate Cricket Scoreboard For Live Telecasts
            </p>
            <div className="flex mt-6 gap-3">
              <FacebookIcon />
              <LinkedInIcon />
            </div>
          </div>

          {/* menus */}
          <div className="flex-1  flex flex-wrap gap-6 md:gap-8 justify-between">
            <div>
              <h3 className="text-base font-extrabold mb-4">About</h3>

              <Link
                href={"/tournament"}
                className="text-sm font-medium mb-3.5 block"
              >
                Tournament
              </Link>
              <Link
                href={"/about"}
                className="text-sm font-medium mb-3.5 block"
              >
                About
              </Link>
              <Link
                href={"/contact"}
                className="text-sm font-medium mb-3.5 block"
              >
                Contact
              </Link>
            </div>

            <div>
              <h3 className="text-base font-extrabold mb-4">Theme</h3>
              <p className="text-sm font-medium mb-3.5 block">Theme1</p>
            </div>

            <div>
              <h3 className="text-base font-extrabold mb-4">Policy</h3>

              <Link
                href={"/privacy-policy"}
                className="text-sm font-medium mb-3.5 block"
              >
                Privacy Policy
              </Link>
              <Link
                href={"/term-and-conditions"}
                className="text-sm font-medium mb-3.5 block"
              >
                Term and Conditions
              </Link>
              <Link
                href={"/refund-policy"}
                className="text-sm font-medium mb-3.5 block"
              >
                Refund Policy
              </Link>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Get Connect With Us</h2>

              <div className="flex items-stretch relative my-5">
                <input
                  type="text"
                  placeholder="Enter email address."
                  className=" h-[50px] min-w-[200px] text-[#D3D3D3] focus:outline-0 pl-5 focus:ring-0 border border-[#FFFFFF4A] rounded-[8px]"
                />
                <SendIcon className={"absolute right-0 top-0"} />
              </div>
              <p>Location</p>
              <p>Phone</p>
            </div>
          </div>
        </div>

        <div className="py-10 text-center border-t border-[#FFFFFF33]">
          © 2025 CRICKET LIVE SCORER. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

function SendIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width={61}
      height={50}
      viewBox="0 0 61 50"
      fill="none"
    >
      <rect x="0.5" width="60.22" height={50} rx={8} fill="white" />
      <path
        d="M29.4111 27.1099L40.4111 16.1099"
        stroke="url(#paint0_linear_31_10)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40.4107 16.1099L33.9107 34.1099C33.8668 34.2056 33.7964 34.2867 33.7078 34.3436C33.6191 34.4005 33.516 34.4307 33.4107 34.4307C33.3054 34.4307 33.2023 34.4005 33.1137 34.3436C33.025 34.2867 32.9546 34.2056 32.9107 34.1099L29.4107 27.1099L22.4107 23.6099C22.315 23.566 22.2338 23.4955 22.177 23.4069C22.1201 23.3183 22.0898 23.2152 22.0898 23.1099C22.0898 23.0045 22.1201 22.9014 22.177 22.8128C22.2338 22.7242 22.315 22.6537 22.4107 22.6099L40.4107 16.1099Z"
        stroke="url(#paint1_linear_31_10)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_31_10"
          x1="29.4111"
          y1="16.1099"
          x2="40.4111"
          y2="27.1099"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF6FD8" />
          <stop offset={1} stopColor="#3813C2" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_31_10"
          x1="22.0898"
          y1="16.1099"
          x2="40.4107"
          y2="34.4307"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF6FD8" />
          <stop offset={1} stopColor="#3813C2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
