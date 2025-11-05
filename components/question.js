"use client";
import { FAQ } from "./FAQ"; // ✅ correct import (not "./question")
import { FAQs } from "@/constants/faqs";
import { useState } from "react";

export default function FAQSection() { // ✅ Capitalized component name
  const [showAll, setShowAll] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const initialCount = 6;

  const handleShowTooltip = () => {
    setShowTooltip(true);
    setTimeout(() => {
      setShowTooltip(false);
    }, 2000);
  };

  const faqsToShow = showAll ? FAQs : FAQs.slice(0, initialCount);

  return (
    <div
      id="faq"
      className="w-full lg:h-[[calc(100vh-120px)]] h-auto px-4 md:px-8 pt-12 box-border bg-[#F8F9FA]"
    >
      <div className="w-full h-auto lg:h-full bg-white flex flex-col md:flex-row items-start justify-between rounded-3xl px-4 py-10 lg:p-16">
        <div className="w-auto md:w-[60%] box-border lg:w-auto flex flex-col items-center md:items-start justify-start">
          <span className="bg-[#E9E9E9] text-[#6B6B6B] font-medium rounded-full px-4 py-1 text-sm anim-1">
            FAQ
          </span>

          <h3 className="mt-2 text-2xl text-black md:text-2xl text-center md:text-left anim-1 font-['Bricolage_Grotesque'] lg:text-3xl">
            Frequently <span className="mx-1 font-bold">Asked</span> Questions
          </h3>

          <span className="mt-2 text-[#323232] w-full lg:w-[500px] text-center md:text-left text-sm md:text-base anim-2">
            Find answers to common questions about SeatPointer features and services.
            If you need more help, feel free to reach out to our support team.
          </span>

          <div className="relative space-y-3 w-full flex flex-col items-center md:items-start">
            <button
              onClick={handleShowTooltip}
              onMouseEnter={handleShowTooltip}
              className="bg-blue-600 text-white mt-4 rounded-full anim-2 cursor-not-allowed px-5 py-2"
            >
              Contact Us
            </button>

            {showTooltip && (
              <div className="bg-[#7D1BD2] opacity-70 text-white text-xs px-3 py-1 rounded-xl pointer-events-none">
                Sorry 😁, this component is under construction
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 md:mt-0 flex flex-col items-end justify-start w-full max-w-[500px]">
          {faqsToShow.map((val, index) => (
            <FAQ
              key={index}
              question={val.question}
              answer={val.answer}
              hidehr={index === faqsToShow.length - 1}
              animStyle={`anim-${(index % 4) + 1}`}
            />
          ))}

          {FAQs.length > initialCount && !showAll ? (
            <button
              onClick={() => setShowAll(true)}
              className="mt-4 px-5 py-2 bg-[#7D1BD2] text-white rounded-full text-sm hover:bg-[#5a137b] transition-colors"
            >
              View More
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
