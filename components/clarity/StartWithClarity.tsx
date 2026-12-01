import Image from "next/image";

export default function StartWithClarity() {
  return (
    <article className="relative min-h-[360px] rounded-[2rem] bg-[#f5575f] px-6 py-8 text-white sm:min-h-[400px] sm:px-8 sm:py-10 lg:min-h-[420px]">
      <div className="relative z-20 ml-[34%] text-right">
        <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
          Start with Clarity
        </h2>
        <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8">
          Get a clear learning path built around your goals.
        </p>
      </div>

      <div className="pointer-events-none absolute -bottom-8 -left-5 z-10 h-[290px] w-[190px] sm:-left-8 sm:h-[355px] sm:w-[235px] lg:h-[390px] lg:w-[260px]">
        <Image
          src="/Group.png"
          alt=""
          fill
          sizes="(max-width: 768px) 190px, 260px"
          className="object-contain object-bottom"
        />
      </div>
    </article>
  );
}
