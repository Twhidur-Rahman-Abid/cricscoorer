import { cn } from "@/app/_utils/cn.mjs";
import React from "react";

const CardWrapper = ({ className, heading = "", children }) => {
  return (
    <div
      className={cn(
        "bg-optional p-4 md:p-8 rounded-[10px] md:rounded-[20px] space-y-6 md:space-y-8",
        className,
        {
          "pt-4": heading,
        }
      )}
    >
      {heading && (
        <h4 className="text-center text-2xl font-medium pb-4 border-b border-[#515C7B]">
          {heading}
        </h4>
      )}
      {children}
    </div>
  );
};

export default CardWrapper;

export const CardBtn = ({ className, borderTextColor, children, ...props }) => {
  const borderTextClass = borderTextColor
    ? { borderColor: borderTextColor, color: borderTextColor }
    : {};
  return (
    <button
      style={borderTextClass}
      className={cn(
        "uppercase rounded-[18px] px-1 h-[70px] text-lg font-extrabold cursor-pointer hover:scale-105 active:scale-95 duration-200 transition-all",
        className,
        borderTextColor && "border"
      )}
      {...props}
    >
      {children}
    </button>
  );
};
