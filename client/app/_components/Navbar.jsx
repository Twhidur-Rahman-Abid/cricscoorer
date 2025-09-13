import Image from "next/image";
import React from "react";
import logo from "../../public/images/logo.svg";
import profile from "../../public/images/profile.svg";
import MobileNav, { NavLink } from "./MobileNav";
import { GradientBtn } from "./common/Button";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-optional py-2.5 sticky top-0 left-0 z-[100] ">
      <div className="container flex justify-between items-center">
        <Image src={logo} alt="logo" />

        {/* menu */}
        <ul className="hidden md:flex text-base font-medium text-white">
          <NavLink label="Home" href={"/"} />
          <NavLink label="tournament" />
          <NavLink label="About" />
          <NavLink label="Contact" />
        </ul>

        <div className="flex items-center gap-6 ">
          <p className="hidden sm:block text-base text-c-blue-100">
            How to use?
          </p>
          <div className="hidden sm:block w-[1px] h-[30px] bg-c-blue-100" />
          {/* <Image src={profile} alt="profile" /> */}
          <Link href={"/login"}>
            <GradientBtn>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-user-round-icon lucide-user-round"
              >
                <circle cx={12} cy={8} r={5} />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>{" "}
              <span>Login/Register</span>
            </GradientBtn>
          </Link>
        </div>

        {/* Mobile nav */}
        <MobileNav />
      </div>
    </nav>
  );
};

export default Navbar;
