import React from "react";
import Image from "next/image";
import SecurityIMG from "@/public/SecurityIMG.png";
function SecurityCompliance_Section() {
  return (
    <section id="security" className="mx-[30px] Security-bg-image  bg-cover bg-center rounded-3xl md:p-20 lg:p-0 ">
      <div className="containers flex lg:flex-row md:flex-col justify-around items-start lg:pt-30 lg:px-30 p-10 md:pt-0 md:p-0 ">
        <div className="flex flex-col gap-[18px] justify-center lg:items-start md:items-center">
          <div className="inline-flex flex-col items-start gap-2 sm:gap-3.5 lg:h-[98px] shrink-0">
            <h1 className="text-white font-syne text-2xl sm:text-3xl md:text-[40px] lg:text-[50px] font-bold leading-tight sm:leading-none">
              Security & Compliance
            </h1>
            <p className="text-white font-inter text-xs sm:text-sm md:text-base font-normal leading-4 sm:leading-5 md:leading-6">
              We prioritize user safety and regulatory compliance:
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:gap-2.5 shrink-0">
            {/* Feature 1 */}
            <div className="flex items-start gap-2 sm:gap-[5px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="flex-shrink-0 mt-0.5"
              >
                <g clipPath="url(#clip0_36_578)">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.22467 0.678158C6.75874 0.507163 8.35954 0.357178 10 0.357178C11.6405 0.357178 13.2413 0.507163 14.7753 0.678158C17.1639 0.944391 19.083 2.86189 19.339 5.25472C19.5023 6.78086 19.6429 8.37095 19.6429 10C19.6429 11.6291 19.5023 13.2192 19.339 14.7453C19.083 17.1382 17.1639 19.0557 14.7753 19.3219C13.2413 19.4929 11.6405 19.6429 10 19.6429C8.35954 19.6429 6.75874 19.4929 5.22467 19.3219C2.83617 19.0557 0.917008 17.1382 0.661002 14.7453C0.497722 13.2192 0.35714 11.6291 0.35714 10C0.35714 8.37095 0.497722 6.78086 0.661002 5.25472C0.917007 2.86189 2.83617 0.944391 5.22467 0.678158ZM14.1713 7.08991C14.5366 6.75859 14.564 6.19393 14.2327 5.82872C13.9014 5.46349 13.3368 5.43599 12.9715 5.76731C11.7848 6.84388 10.8933 7.81141 10.1408 8.98596C9.59271 9.84136 9.13135 10.7864 8.67961 11.9317L7.06955 10.2713C6.72627 9.91733 6.16101 9.90863 5.80701 10.2519C5.45301 10.5952 5.44431 11.1604 5.78758 11.5144L8.38498 14.193C8.60064 14.4155 8.91617 14.5102 9.21865 14.4433C9.52112 14.3765 9.76735 14.1576 9.8692 13.865C10.4695 12.1405 11.0025 10.9511 11.6443 9.94929C12.2827 8.95299 13.0528 8.10458 14.1713 7.08991Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_36_578">
                    <rect width="20" height="20" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <div className="text-white font-inter text-sm sm:text-base md:text-lg font-medium leading-5 sm:leading-6 md:leading-[28px] w-full sm:w-auto md:w-[444px]">
                End-to-End Encryption keeps your financial data private and
                secure.
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-2 sm:gap-[5px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="flex-shrink-0 mt-0.5"
              >
                <g clipPath="url(#clip0_36_578)">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.22467 0.678158C6.75874 0.507163 8.35954 0.357178 10 0.357178C11.6405 0.357178 13.2413 0.507163 14.7753 0.678158C17.1639 0.944391 19.083 2.86189 19.339 5.25472C19.5023 6.78086 19.6429 8.37095 19.6429 10C19.6429 11.6291 19.5023 13.2192 19.339 14.7453C19.083 17.1382 17.1639 19.0557 14.7753 19.3219C13.2413 19.4929 11.6405 19.6429 10 19.6429C8.35954 19.6429 6.75874 19.4929 5.22467 19.3219C2.83617 19.0557 0.917008 17.1382 0.661002 14.7453C0.497722 13.2192 0.35714 11.6291 0.35714 10C0.35714 8.37095 0.497722 6.78086 0.661002 5.25472C0.917007 2.86189 2.83617 0.944391 5.22467 0.678158ZM14.1713 7.08991C14.5366 6.75859 14.564 6.19393 14.2327 5.82872C13.9014 5.46349 13.3368 5.43599 12.9715 5.76731C11.7848 6.84388 10.8933 7.81141 10.1408 8.98596C9.59271 9.84136 9.13135 10.7864 8.67961 11.9317L7.06955 10.2713C6.72627 9.91733 6.16101 9.90863 5.80701 10.2519C5.45301 10.5952 5.44431 11.1604 5.78758 11.5144L8.38498 14.193C8.60064 14.4155 8.91617 14.5102 9.21865 14.4433C9.52112 14.3765 9.76735 14.1576 9.8692 13.865C10.4695 12.1405 11.0025 10.9511 11.6443 9.94929C12.2827 8.95299 13.0528 8.10458 14.1713 7.08991Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_36_578">
                    <rect width="20" height="20" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <div className="text-white font-inter text-sm sm:text-base md:text-lg font-medium leading-5 sm:leading-6 md:leading-[28px] w-full sm:w-auto md:w-[444px]">
                Recommended Fintech APIs ensure seamless, compliant
                transactions.
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-2 sm:gap-[5px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="flex-shrink-0 mt-0.5"
              >
                <g clipPath="url(#clip0_36_578)">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.22467 0.678158C6.75874 0.507163 8.35954 0.357178 10 0.357178C11.6405 0.357178 13.2413 0.507163 14.7753 0.678158C17.1639 0.944391 19.083 2.86189 19.339 5.25472C19.5023 6.78086 19.6429 8.37095 19.6429 10C19.6429 11.6291 19.5023 13.2192 19.339 14.7453C19.083 17.1382 17.1639 19.0557 14.7753 19.3219C13.2413 19.4929 11.6405 19.6429 10 19.6429C8.35954 19.6429 6.75874 19.4929 5.22467 19.3219C2.83617 19.0557 0.917008 17.1382 0.661002 14.7453C0.497722 13.2192 0.35714 11.6291 0.35714 10C0.35714 8.37095 0.497722 6.78086 0.661002 5.25472C0.917007 2.86189 2.83617 0.944391 5.22467 0.678158ZM14.1713 7.08991C14.5366 6.75859 14.564 6.19393 14.2327 5.82872C13.9014 5.46349 13.3368 5.43599 12.9715 5.76731C11.7848 6.84388 10.8933 7.81141 10.1408 8.98596C9.59271 9.84136 9.13135 10.7864 8.67961 11.9317L7.06955 10.2713C6.72627 9.91733 6.16101 9.90863 5.80701 10.2519C5.45301 10.5952 5.44431 11.1604 5.78758 11.5144L8.38498 14.193C8.60064 14.4155 8.91617 14.5102 9.21865 14.4433C9.52112 14.3765 9.76735 14.1576 9.8692 13.865C10.4695 12.1405 11.0025 10.9511 11.6443 9.94929C12.2827 8.95299 13.0528 8.10458 14.1713 7.08991Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_36_578">
                    <rect width="20" height="20" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <div className="text-white font-inter text-sm sm:text-base md:text-lg font-medium leading-5 sm:leading-6 md:leading-[28px] w-full sm:w-auto md:w-[444px]">
                Adheres to industry security standards for payment processing
                and data protection.
              </div>
            </div>
          </div>
        </div>
        <div className="mb-[-79px] md:hidden hidden lg:block">
          <Image src={SecurityIMG} alt="SecurityIMG" />
        </div>
      </div>
    </section>
  );
}

export default SecurityCompliance_Section;
