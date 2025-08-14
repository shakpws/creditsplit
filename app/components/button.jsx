import React from "react";

function button({ text, color, bgcolor }) {
  return (
    <button
      className={` rounded-[33px] ${bgcolor} flex justify-center items-center w-3xs  p-[12px_30px] gap-2.5`}
    >
      <span
        className={`${color} font-inter text-base font-semibold leading-[22px]`}
      >
        {text}
      </span>
    </button>
  );
}

export default button;
