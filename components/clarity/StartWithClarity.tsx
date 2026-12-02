"use client";

import Image from "next/image";
import { useState } from "react";

export default function StartWithClarity() {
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
          className={`absolute inset-0 z-20 overflow-hidden rounded-[2rem] bg-[#f5575f] transition-transform duration-500 ease-in-out ${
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
            <div className="relative z-20 ml-[34%] text-right">
              <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                Start with Clarity
              </h2>
              <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8">
                Get a clear learning path built around your goals.
              </p>
            </div>

            <div className="pointer-events-none absolute -bottom-6 -left-5 z-10 h-[275px] w-[180px] sm:-bottom-7 sm:-left-7 sm:h-[303px] sm:w-[200px] lg:h-[317px] lg:w-[211px]">
              <Image
                src="/Group.png"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 768px) 180px, 211px"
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
                <div className="absolute inset-x-0 top-0 h-[38%] rounded-[2rem] bg-[#f5575f] lg:h-[42%] xl:h-[38%]" />
                <div className="absolute inset-x-0 bottom-0 h-[36%] rounded-[2rem] bg-[#f5575f]" />
                <span className="absolute left-0 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white sm:h-32 sm:w-32" />
                <span className="absolute right-0 top-1/2 h-28 w-28 translate-x-1/2 -translate-y-1/2 rounded-full bg-white sm:h-32 sm:w-32" />
              </div>

              <div className="absolute bottom-0 left-0 z-10 h-full w-[60%]">
                <Image
                  src="/clarity-hover.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 60vw, 360px"
                  className="card-image-float object-contain object-left-bottom"
                />
              </div>

              <span className="absolute left-[20%] top-8 z-20 flex h-16 w-16 -rotate-12 items-center justify-center rounded-full bg-white text-xl font-black italic text-orange-500 shadow-sm after:absolute after:-bottom-1 after:left-3 after:h-0 after:w-0 after:border-x-[9px] after:border-x-transparent after:border-t-[12px] after:border-t-white sm:h-20 sm:w-20 sm:text-2xl">
                Wow!
              </span>
              <span className="absolute bottom-10 right-[22%] z-20 flex h-14 w-14 rotate-12 items-center justify-center rounded-full bg-white text-lg font-black italic text-orange-500 shadow-sm after:absolute after:-bottom-1 after:right-3 after:h-0 after:w-0 after:border-x-[8px] after:border-x-transparent after:border-t-[11px] after:border-t-white sm:h-16 sm:w-16 sm:text-xl">
                Wow!
              </span>

              <div className="relative z-20 ml-[54%] w-[46%] pt-8 sm:pt-10">
                <h2 className="text-lg font-bold leading-tight sm:text-xl xl:text-2xl">
                  Clarity unlocked&mdash; stickers, sips, and skills all in one go!
                </h2>
              </div>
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
            ←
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
            →
          </button>
        </>
      )}
    </article>
  );
}
