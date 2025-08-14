import React from "react";
import Image from "next/image";
import Button from "./button";
import Hero_IMG from "@/public/Hero_IMG.png";

function Hero_Section() {
  return (
    <section
      id="home"
      className="rounded-xl md:rounded-2xl lg:rounded-3xl bg-cover bg-center Hero-bg-image"
    >
      <div className="container mx-auto flex flex-col items-center justify-between px-4 sm:px-6">
        {/* Text Content */}
        <div className="flex flex-col py-16 md:py-8 sm:py-24  lg:p-[164px] w-full md:w-[800px] lg:w-[1240px] justify-center items-center gap-6 sm:gap-7  md:gap-[28px]">
          <div className="flex flex-col items-center justify-center gap-3 sm:gap-4">
            <h1 className="text-white text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-bold uppercase leading-tight sm:leading-none w-full">
              Build Credit While Splitting Bills
            </h1>
            <p className="text-white text-center px-0 sm:px-4 lg:px-[16px] font-inter text-base sm:text-lg md:text-xl lg:text-lg font-medium leading-5 sm:leading-6 max-w-[90%] md:max-w-full">
              Whether you're getting your first place or living with friends,
              Credit Split helps you build real credit from everyday payments —
              rent, Wi-Fi, utilities, and more.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col items-center  sm:flex-row gap-3 sm:gap-4 md:gap-[22px] w-full sm:w-auto justify-center">
            <Button
              text="Start Building Credit"
              color="text-sky-400"
              bgcolor="bg-white"
              className="w-full sm:w-auto px-6 py-3 text-sm sm:text-base"
            />
            <Button
              text="Membership Portal"
              color="text-white"
              bgcolor="border-2 border-white"
              className="w-full sm:w-auto px-6 py-3 text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Image - Only show on larger screens if needed */}
        <div className=" mt-8 lg:mt-12">
          <Image
            src={Hero_IMG}
            alt="Image"
            className="w-full max-w-2xl lg:max-w-4xl xl:max-w-5xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero_Section;
