"use client";
import { useEffect, useState } from "react";
import image1 from "../(assets)/image1.svg";
import Image from "next/image";

function AboutWidget() {
  let [sheet, setSheet] = useState("about-me");

  useEffect(() => {
    // No need to render components here — React handles that automatically.
  }, [sheet]);

  return (
    <div className="rounded-xl my-auto max-h-fit bg-[#343A41] p-3 sm:p-4 grow flex gap-3 sm:gap-2 shadow-black shadow-md min-h-1/2">
      <div className="flex justify-center sm:justify-start h-fit ">
        <Image
          width={30}
          height={30}
          src={image1}
          alt="Image"
          className="min-w-6 min-h-6 sm:w-auto sm:h-auto"
        />
      </div>

      <div className="overflow-hidden flex flex-col gap-10 grow">
        {/* Navbar Buttons */}
        <div className="bg-[#171717] flex justify-between items-center p-3 sm:p-4 rounded-xl gap-2 ">
          <ButtonComponent
            value={"about-me"}
            label={"About Me"}
            setSheet={setSheet}
            active={sheet === "about-me"}
          />
          <ButtonComponent
            value={"experience"}
            label={"Experience"}
            setSheet={setSheet}
            active={sheet === "experience"}
          />
          <ButtonComponent
            value={"recommended"}
            label={"Recommended"}
            setSheet={setSheet}
            active={sheet === "recommended"}
          />
        </div>

        {/* Content */}
        <div className="text-sm sm:text-base mt-3 sm:mt-0 text-[#969696] mx-2">
          {sheet === "about-me" && (
            <p className="line-clamp-6">
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
              working at this awesome company for 3 years now. <br />
              <br />
              I was born and raised in Albany, NY & have been living in
              Santa Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters — Emma and Ella. Both of them are just starting
              school, so my calendar is usually blocked between 9–10 AM. This is
              a...
            </p>
          )}
          {sheet === "experience" && (
            <p className="line-clamp-6">
              I have over 5 years of experience in sales and customer
              relationship management. Throughout my career, I have consistently
              exceeded sales...
            </p>
          )}
          {sheet === "recommended" && (
            <p className="line-clamp-6">Recommended content</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AboutWidget;

// ✅ Button Component (Active Highlight + Hover Animation)
const ButtonComponent = ({ label, value, setSheet, active }) => {
  return (
    <>
      <label
        htmlFor={value}
        className={`
          relative overflow-hidden group
          text-[#9FAAB2] rounded-xl w-fit 
          px-4 sm:px- md:px-7 lg:px-10 sm:px-10 py-3 text-center 
          hover:cursor-pointer 
          shadow-black 
          text-sm md:text-base lg:txt-xl
          transition-all duration-300 ease-in-out
          ${active ? "bg-[#28292F] shadow-[0px_25px_25px_rgba(0,0,0,7)]" : "bg-transparent"}
        `}
      >
        {/* Animated background layer */}
        <span
          className={`
            absolute inset-0 left-0 top-0 bg-[#202224]
            w-0 group-hover:w-full
            transition-all duration-300 ease-in-out
            z-0
            ${active ? "hidden" : "visible"}
          `}
        ></span>

        {/* Label text */}
        <span className="relative z-10 mx-auto">{label}</span>
      </label>

      {/* Hidden radio input for state management */}
      <input
        type="radio"
        value={value}
        name="navigation"
        id={value}
        className="hidden"
        onClick={() => setSheet(value)}
      />
    </>
  );
};
