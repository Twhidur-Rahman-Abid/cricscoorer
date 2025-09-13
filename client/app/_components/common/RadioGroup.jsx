import React from "react";

const RadioGroup = ({ radioOptions, name = "", label, error, className }) => {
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

      <div className={className}>
        {radioOptions?.map((option, i) => (
          <div
            key={"" + option?.value + "" + i}
            class="inline-flex items-center"
          >
            <label
              class="relative flex items-center cursor-pointer"
              htmlFor={option?.value}
            >
              <input
                name={name}
                type="radio"
                class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-[#C6D8FF] checked:border-[#C6D8FF] transition-all"
                id={option?.value}
              />
              <span class="absolute bg-[#C6D8FF] w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
            </label>
            <label class="ml-2  cursor-pointer text-sm" htmlFor={option?.value}>
              {option?.label}
            </label>
          </div>
        ))}
      </div>
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default RadioGroup;
