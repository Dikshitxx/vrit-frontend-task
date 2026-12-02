"use client";

import Image from "next/image";
import { useState } from "react";

export default function LearnByDoing() {
  const [isHovered, setIsHovered] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [isCardOnTop, setIsCardOnTop] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  return (
    <article
      onMouseEnter={() => {
        setIsHovered(true);
        setIsCardOnTop(true);
        if (!showExample) {
          setIsTransitioning(true);
        }
        setShowExample(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (showExample) {
          setIsTransitioning(true);
        }
        setShowExample(false);
        if (!showExample && !isTransitioning) {
          setIsCardOnTop(false);
        }
      }}
      className={`relative h-[341px] w-full text-white ${
        isCardOnTop ? "z-50" : ""
      }`}
    >
      <div className="absolute inset-0">
        <div
          aria-hidden={showExample}
          className={`absolute inset-0 z-20 overflow-hidden rounded-[2rem] bg-[#5597a0] transition-transform duration-500 ease-in-out ${
            showExample ? "-translate-x-[100vw]" : "translate-x-0"
          }`}
          onTransitionStart={(event) => {
            if (event.propertyName === "transform") {
              setIsTransitioning(true);
            }
          }}
          onTransitionEnd={(event) => {
            if (event.propertyName !== "transform") return;

            setIsTransitioning(false);
            if (!showExample && !isHovered) {
              setIsCardOnTop(false);
            }
          }}
        >
          <div className="relative h-full px-6 py-8 sm:px-8 sm:py-10">
            <div className="relative z-20 mr-[32%]">
              <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                Learn by Doing
              </h2>
              <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8">
                Build practical skills through hands-on projects.
              </p>
            </div>

            <div className="pointer-events-none absolute -bottom-6 -right-4 z-10 h-[270px] w-[175px] sm:-right-5 sm:h-[298px] sm:w-[196px] lg:h-[313px] lg:w-[211px]">
              <Image
                src="/Doinng.png"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 768px) 175px, 211px"
                className="card-image-float object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        <div className="absolute inset-0 z-30 overflow-hidden rounded-[2rem]">
          <div
            aria-hidden={!showExample}
            className={`absolute inset-0 transition-transform duration-300 ease-in-out ${
              showExample ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-white">
              <div className="absolute inset-0 z-0 rounded-[2rem] bg-white">
                <div className="absolute inset-x-0 top-0 h-[38%] rounded-[2rem] bg-[#5597a0] lg:h-[42%] xl:h-[38%]" />
                <div className="absolute inset-x-0 bottom-0 h-[36%] rounded-[2rem] bg-[#5597a0]" />
                <span className="absolute left-0 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white sm:h-32 sm:w-32" />
                <span className="absolute right-0 top-1/2 h-28 w-28 translate-x-1/2 -translate-y-1/2 rounded-full bg-white sm:h-32 sm:w-32" />
              </div>

              <div className="absolute bottom-0 left-[7%] z-10 h-[92%] w-[86%]">
                <Image
                  src="/doing%20hover.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 86vw, 508px"
                  className="card-image-float object-contain object-bottom"
                />
              </div>

              <h2 className="absolute left-[13%] top-[12%] z-20 w-[48%] text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                Focused faces&mdash;learning
                <br />
                mode: ON!
              </h2>
            </div>
          </div>
        </div>
      </div>

      {isHovered && (
        <>
          <button
            type="button"
            aria-label="Show previous card"
            onClick={() => {
              if (showExample) {
                setIsTransitioning(true);
                setShowExample(false);
              }
            }}
            className="absolute left-0 top-1/2 z-40 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-white text-4xl leading-none text-slate-800 shadow-lg transition-transform hover:scale-105"
          >
            &larr;
          </button>
          <button
            type="button"
            aria-label="Show next card"
            onClick={() => {
              if (!showExample) {
                setIsTransitioning(true);
                setShowExample(true);
              }
            }}
            className="absolute right-0 top-1/2 z-40 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-white text-4xl leading-none text-slate-800 shadow-lg transition-transform hover:scale-105"
          >
            &rarr;
          </button>
        </>
      )}
    </article>
  );
}
