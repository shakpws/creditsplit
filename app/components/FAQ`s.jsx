import React from "react";
import FAQ from "./FAQ";
function FAQs() {
  const faqItems = [
    {
      head: "Credit Eligibility",
      title: " Who can qualify for credit-building features?",
      description:
        "Your security deposit ($50-$500) becomes your credit limit and is fully refundable when you close your account in good standing. The deposit is held securely in an FDIC-insured account.",
    },
    {
      head: "Payment Flow",
      title: " How does money move between users and billers?",
      description:
        "Perfect! Our secured credit card is designed specifically for people with no credit or those looking to rebuild. No credit check is required for approval - your deposit guarantees your credit line.",
    },
    {
      head: "Security",
      title:
        " What protections are in place for my personal and banking information?",
      description:
        "Most customers see their credit score appear within 1-2 months and steady improvements within 3-6 months of consistent, on-time payments. Results vary based on your overall credit profile.",
    },
    // Add more FAQ items as needed
  ];
  return (
    <section id="faq" className="mx-auto pb-[50px] pt-[80px] md:pb-[80px] md:pt-[120px] lg:pb-[100px] lg:pt-[183px]">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col gap-[30px] md:gap-[50px] lg:gap-[75px] justify-center items-center">
          <div className="inline-flex flex-col items-center gap-2 md:gap-3.5">
            <h1 className="text-[#252525] text-center font-syne text-[32px] md:text-[40px] lg:text-[50px] font-bold leading-tight">
              FAQ's
            </h1>
            <p className="text-[#252525] text-center font-inter text-sm md:text-base font-normal leading-5 md:leading-6 max-w-[90%] md:max-w-[80%] lg:max-w-full">
              Answers to common questions to reduce confusion and support
              decision-making:
            </p>
          </div>
          <FAQ items={faqItems} />
        </div>
      </div>
    </section>
  );
}

export default FAQs;
