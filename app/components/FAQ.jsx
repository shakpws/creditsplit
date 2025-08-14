"use client";
import { useState, useCallback, memo } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// Memoize the FAQItem to prevent re-renders when parent updates
const FAQItem = memo(({ head, title, description, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 pb-3 md:pb-4 mb-4 md:mb-[22px]">
  <button
    className="flex justify-between items-center w-full text-left hover:cursor-pointer group"
    onClick={onClick}
    aria-expanded={isOpen}
  >
    <h3 className="text-[#252525] font-inter text-lg md:text-[20px] lg:text-[22px] font-medium leading-tight">
      <span className="text-[#23B371] font-inter text-lg md:text-[20px] lg:text-[22px] font-medium mr-1">
        {head}
      </span>
      {title}
    </h3>
    {isOpen ? (
      <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-gray-700 transition-transform duration-200 group-hover:text-[#23B371]" />
    ) : (
      <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-gray-700 transition-transform duration-200 group-hover:text-[#23B371]" />
    )}
  </button>
  {isOpen && (
    <div className="mt-2 md:mt-3 text-[#252525] text-sm md:text-base">
      <p>{description}</p>
    </div>
  )}
</div>
  );
});
FAQItem.displayName = "FAQItem"; // Required for React DevTools

const FAQ = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  // Memoize the toggle function
  const toggleItem = useCallback((index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    // flex flex-col gap-[22px] justify-center
    <div className="w-full px-4 sm:px-6 lg:px-8 max-w-sm sm:max-w-md md:max-w-xl lg:max-w-3xl mx-auto">
  {items.map((item, index) => (
    <FAQItem
      key={item.title}
      head={item.head}
      title={item.title}
      description={item.description}
      isOpen={openIndex === index}
      onClick={() => toggleItem(index)}
    />
  ))}
</div>
  );
};

export default FAQ;
