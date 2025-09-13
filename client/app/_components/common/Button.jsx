import { cn } from "@/app/_utils/cn.mjs";

export const GradientBtn = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={cn(
        `py-2 md:py-3 px-3 md:px-3.5 flex gap-1.5 md:gap-2 items-center justify-center rounded-[44px] text-xs md:text-sm font-semibold cursor-pointer bg-[linear-gradient(121deg,_#FF6FD8_11.94%,_#3813C2_87.45%)] hover:bg-[linear-gradient(121deg,_#3813C2_11.94%,_#FF6FD8_87.45%)] duration-300 transition-all active:scale-95 `,
        className
      )}
    >
      {children}
    </button>
  );
};
export const Button = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={cn(
        `py-2 md:py-3 px-3 md:px-3.5 flex gap-1.5 md:gap-2 items-center justify-center rounded-[44px] text-xs md:text-sm font-semibold cursor-pointer bg-[#222B45] border border-[#343B4F] hover:bg-c-pink duration-300 transition-all active:scale-95 `,
        className
      )}
    >
      {children}
    </button>
  );
};
