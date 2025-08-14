import React from "react";

function Footer() {
  return (
    <div className="bg-white p-2 sm:p-[10px]">
      <section className="mx-4 sm:mx-[30px] bg-[#252525] mt-6 sm:mt-10 pb-6 sm:pb-[25px] pt-12 sm:pt-[70px] rounded-2xl sm:rounded-3xl">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col justify-center items-center gap-12 sm:gap-16 md:gap-[94px]">
            {/* Contact Content */}
            <div className="flex flex-col justify-center items-center gap-8 md:gap-[52px] w-full">
              {/* Email Section */}
              <div className="inline-flex flex-col items-center gap-3 sm:gap-4 w-full">
                <p className="text-white text-center font-inter text-lg sm:text-[22px] font-normal leading-tight">
                  Have Questions or Ideas? Let's Talk.
                </p>
                <h1 className="text-center font-syne pb-1 sm:pb-[5px] text-3xl sm:text-4xl md:text-[50px] font-bold leading-tight bg-gradient-to-r from-[#38BDFA] via-[#38BDFA] to-[#23B371] bg-clip-text text-transparent">
                  info@creditsplit.com
                </h1>
              </div>

              {/* Social Media Section */}
              <div className="flex w-full max-w-[90%] md:max-w-[1200px] flex-col items-center gap-3 sm:gap-4">
                <p className="text-white text-center font-inter text-lg sm:text-[22px] font-normal leading-tight">
                  Stay Connected
                </p>
                <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-[28px]">
                  <h1 className="text-center font-syne pb-1 sm:pb-[5px] text-2xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold leading-tight bg-gradient-to-r from-[#38BDFA] via-[#38BDFA] to-[#23B371] bg-clip-text text-transparent">
                    Facebook
                  </h1>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <circle cx="10" cy="10" r="10" fill="white" />
                  </svg>
                  <h1 className="text-center font-syne pb-1 sm:pb-[5px] text-2xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold leading-tight bg-gradient-to-r from-[#38BDFA] via-[#38BDFA] to-[#23B371] bg-clip-text text-transparent">
                    Instagram
                  </h1>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <circle cx="10" cy="10" r="10" fill="white" />
                  </svg>
                  <h1 className="text-center font-syne pb-1 sm:pb-[5px] text-2xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold leading-tight bg-gradient-to-r from-[#38BDFA] via-[#38BDFA] to-[#23B371] bg-clip-text text-transparent">
                    Linkedin
                  </h1>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex flex-col sm:flex-row justify-center sm:justify-around w-full items-center gap-4 sm:gap-0">
              <p className="text-white text-center font-inter text-sm sm:text-base font-normal leading-tight">
                Privacy Policy
              </p>
              <p className="text-white text-center font-inter text-sm sm:text-base font-normal leading-tight">
                Copyright © 2025 Credit Split
              </p>
              <p className="text-white text-center font-inter text-sm sm:text-base font-normal leading-tight">
                Terms Of Use
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Footer;
