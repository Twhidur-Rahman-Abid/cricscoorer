"use client";
import { useOutsideClick } from "@/app/_hook/useOutsideClick.mjs";
import React, { useState } from "react";

const Select = ({
  placeholder = "-- Select --",
  name = "",
  label,
  error,
  options,
  className,
  defaultValue = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useOutsideClick(() => setIsOpen(false));
  const [select, setSelect] = useState(defaultValue);

  const handleSelect = (value) => {
    setSelect(value);
    setIsOpen(false);
  };
  return (
    <div ref={ref} className="flex-1 flex flex-col gap-3">
      {label && (
        <label
          htmlFor={name}
          className={`text-left ${error ? "text-red-500" : "text-c-blue-200"}`}
        >
          {label}
        </label>
      )}

      <button
        name=""
        id=""
        className={`py-3 md:py-3.5 px-5 md:px-6 rounded-full bg-[#1D223F] border ${
          error ? "border-red-500" : "border-[#2A2E44]"
        } text-[#BABABA] w-full 
        outline-none ring-0
        focus:outline-none focus:ring-0 duration-300 transition-all
        focus:border-c-pink text-sm font-semibold cursor-pointer text-left flex items-center justify-between gap-6 ${className}`}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="truncate">{select?.label || placeholder}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={10}
          height={6}
          viewBox="0 0 10 6"
          fill="none"
        >
          <path
            d="M1 1L5 5L9 1"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {isOpen && (
        <div
          className={`w-full rounded-xl bg-[#1D223F] p-1.5 md:p-2 ${
            isOpen ? "scale-y-100" : "scale-y-0"
          } transition-all duration-300 max-h-[260px] overflow-y-auto`}
        >
          {options?.map((option, i) => (
            <p
              key={i}
              onClick={() => handleSelect(option)}
              className="p-1.5 rounded-md text-xs capitalize cursor-pointer hover:bg-optional w-full"
            >
              {option?.label}
            </p>
          ))}
        </div>
      )}
      <input type="text" hidden defaultValue={select?.value} />
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default Select;
