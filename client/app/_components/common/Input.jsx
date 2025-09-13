import { cn } from "@/app/_utils/cn.mjs";
import React from "react";

const Input = ({
  type = "text",
  placeholder = "",
  name = "",
  label,
  error,
  className,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      {label && (
        <label
          htmlFor={name}
          className={`text-left ${error ? "text-red-500" : "text-c-blue-200"}`}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        {...props}
        className={cn(
          `py-3 md:py-3.5 px-5 md:px-6 rounded-full bg-[#1D223F] border  text-[#BABABA] w-full 
        outline-none ring-0
        focus:outline-none focus:ring-0 duration-300 transition-all
        focus:border-c-pink text-sm font-semibold`,
          error ? "border-red-500" : "border-[#2A2E44]",
          className
        )}
      />
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
