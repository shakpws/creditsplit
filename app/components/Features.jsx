import React from "react";
import Image from "next/image";
import FeaturesIMG from "@/public/FeaturesIMG.png";
function Features() {
  return (
    <div className="flex flex-col-reverse md:flex-col lg:flex-row justify-center items-center gap-8 sm:gap-12 md:gap-16 lg:gap-[135px] px-4 sm:px-6">
      {/* Image Container - Now comes first in DOM for mobile (flex-col-reverse) */}
      <div className="w-full md:w-auto">
        <Image
          src={FeaturesIMG}
          alt="FeaturesIMG"
          className="w-full max-w-[500px] md:max-w-none mx-auto"
        />
      </div>

      {/* Content Container */}
      <div className="flex w-full md:w-[584px] flex-col items-start md:items-center gap-6 md:gap-9">
        <div className="flex flex-col items-start gap-2 md:gap-3.5 w-full">
          <h1 className="text-[#252525] font-syne text-3xl sm:text-4xl md:text-[50px] font-bold leading-tight">
            Features
          </h1>
          <p className="text-[#252525] font-inter text-sm sm:text-base font-normal leading-5 sm:leading-6">
            Highlighting what makes the platform valuable:
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 md:gap-5 w-full">
          {/* Feature 1 */}
          <div className="flex flex-col items-start gap-2 md:gap-2.5 w-full">
            <h1 className="text-[#23B371] font-inter text-xl sm:text-2xl md:text-[26px] font-semibold leading-tight">
              Roommate Workflows
            </h1>
            <p className="text-[#252525] font-inter text-sm sm:text-base font-normal leading-5 sm:leading-6">
              Organize rent, utilities, and shared expenses in one place.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-start gap-2 md:gap-2.5 w-full">
            <h1 className="text-[#FBD051] font-inter text-xl sm:text-2xl md:text-[26px] font-semibold leading-tight">
              Credit Tips
            </h1>
            <p className="text-[#252525] font-inter text-sm sm:text-base font-normal leading-5 sm:leading-6">
              Guidance tailored to help users build and maintain good credit.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-start gap-2 md:gap-2.5 w-full">
            <h1 className="text-[#38BDFA] font-inter text-xl sm:text-2xl md:text-[26px] font-semibold leading-tight">
              Bank Linking Guidance
            </h1>
            <p className="text-[#252525] font-inter text-sm sm:text-base font-normal leading-5 sm:leading-6">
              Simple steps to securely connect your bank accounts for faster
              payments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
