"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useOutsideClick } from "../_hook/useOutsideClick.mjs";

const MobileNav = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useOutsideClick(() => setIsOpen(false));

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <svg
        onClick={() => setIsOpen(true)}
        className="md:hidden cursor-pointer text-white scale-125"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-menu-icon lucide-menu"
      >
        <path d="M4 5h16" />
        <path d="M4 12h16" />
        <path d="M4 19h16" />
      </svg>

      {/* menu */}
      {/* top-[69px] h-[calc(100vh-69px)]  */}
      {isOpen && (
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] md:hidden " />
      )}
      <div
        ref={ref}
        className={`absolute ${
          isOpen ? "left-0" : "-left-full"
        } top-0 h-screen md:hidden shadow-2xl transition-all duration-300   w-[300px] bg-optional`}
      >
        <svg
          onClick={() => setIsOpen(false)}
          className="cursor-pointer relative left-[260px] text-white z-10 top-3"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-x-icon lucide-x"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
        <ul className="flex flex-col gap-6 text-base font-medium text-white">
          <NavLink label="Home" href="/" />
          <NavLink label="tournament" />
          <NavLink label="About" />
          <NavLink label="Contact" />
        </ul>
      </div>
    </>
  );
};

export default MobileNav;

export function NavLink({ label = "", href }) {
  const pathname = usePathname();
  const url = href || "/" + label.toLowerCase();
  const isActive = pathname === url;
  return (
    <li>
      <Link
        href={url}
        className={`py-5 px-4 hover:scale-x-110 hover:text-purple-500 transition-all duration-300 capitalize ${
          isActive && "text-purple-500"
        }`}
      >
        {label}
      </Link>
    </li>
  );
}
