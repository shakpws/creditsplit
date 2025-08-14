import React from "react";
import Image from "next/image";
import Card1 from "@/public/Card1.png";
import Card2 from "@/public/Card2.png";
import Card3 from "@/public/Card3.png";
import LeftArrow from "@/public/LeftDownArrow.svg";
import RightArrow from "@/public/RightDownArrow.svg";

function HowItWork_Section() {
  return (
    <div  className="flex lg:flex-row md:flex-col flex-col  lg:items-start md:items-center md:gap-[85px] lg:justify-center  md:justify-center lg:gap-[173px] gap-[40px] ">
      {/* How It Works */}
      <div className="flex lg:w-full  w-[80%] md:w-[456px] flex-col items-start  gap-3 sm:gap-3.5">
        <h2 className="w-full text-[#252525] font-syne text-3xl sm:text-4xl md:text-[50px] font-bold leading-tight sm:leading-none">
          How It Works
        </h2>
        <p className="w-full text-[#252525] font-inter text-sm sm:text-base font-normal leading-5 sm:leading-6">
          A simple, step-by-step process designed to make things easy,
          transparent, and efficient from start to finish.
        </p>
      </div>
      {/* Bill Splitting */}
      <div className="flex items-center justify-center sm:justify-center gap-[34.92px] sm:gap-0 ">
        <div className="flex flex-col items-center justify-center w-xl gap-[20px] md:gap-[61px] lg:gap-[61px]">
          <div className="flex items-center justify-center md:justify-between md:w-full gap-[20px] lg:gap-[67.91px] md:gap-[67.91px]">
            <div>
              <Image src={Card1} alt="Card1" className="p-0 m-0 lg:block hidden md:block" />
            </div>
            <div className="lg:w-[25vw]   ">
              <p className="text-[#23B371] font-inter text-[26px] font-semibold leading-none">
                Bill Splitting
              </p>
              <p className="text-[#252525] font-inter text-base font-normal leading-6">
                Effortlessly divide shared expenses among roommates without
                manual calculations.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-between md:w-full gap-[20px] lg:gap-[67.91px] md:gap-[67.91px]">
            <div className="relative ">
              <Image
                src={LeftArrow}
                alt="Left Arrow"
                width={24} // Set appropriate dimensions
                height={34}
                className="p-0 m-0 absolute top-[-90px] left-[-15px] lg:block md:block hidden"
              />
              <Image src={Card2} alt="Card1" className="p-0 m-0 lg:block hidden md:block" />
              <Image
                src={RightArrow}
                alt="Left Arrow"
                width={24} // Set appropriate dimensions
                height={34}
                className="p-0 m-0 absolute lg:top-[80px] md:top-[60px] hidden lg:block md:block  right-[-10px] "
              />
            </div>
            <div className="lg:w-[25vw] ">
              <p className="text-[#23B371] font-inter text-[26px] font-semibold leading-none">
                AI Routing
              </p>
              <p className="text-[#252525] font-inter text-base font-normal leading-6">
                Our system uses smart payment routing to ensure bills are paid
                on time, every time.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-between md:w-full gap-[20px] lg:gap-[67.91px] md:gap-[67.91px] ">
            <div>
              <Image src={Card3} alt="Card1" className="p-0 m-0 lg:block hidden md:block" />
            </div>
            <div className="lg:w-[25vw] ">
              <p className="text-[#23B371] font-inter text-[26px] font-semibold leading-none">
                Credit Billing Tips
              </p>
              <p className="text-[#252525] font-inter text-base font-normal leading-6">
                Personalized insights help you improve your credit score while
                managing shared finances.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HowItWork_Section;
