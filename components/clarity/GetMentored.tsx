import Image from "next/image";

export default function GetMentored() {
  return (
    <article className="relative min-h-[360px] rounded-[2rem] bg-[#6d62a6] px-6 py-8 text-white sm:min-h-[400px] sm:px-8 sm:py-10 lg:min-h-[420px]">
      <div className="relative z-20 ml-[38%] text-right">
        <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
          Get Mentored &amp; Supported
        </h2>
        <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8">
          Get guidance and support from experienced mentors.
        </p>
      </div>

      <div className="pointer-events-none absolute -bottom-8 -left-4 z-10 h-[235px] w-[260px] sm:-left-6 sm:h-[275px] sm:w-[300px] lg:h-[300px] lg:w-[340px]">
        <Image
          src="/mentor.png"
          alt=""
          fill
          sizes="(max-width: 768px) 260px, 340px"
          className="object-contain object-bottom"
        />
      </div>
    </article>
  );
}
