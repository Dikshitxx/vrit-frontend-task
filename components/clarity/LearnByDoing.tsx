import Image from "next/image";

export default function LearnByDoing() {
  return (
    <article className="relative h-[341px] w-full overflow-hidden rounded-[2rem] bg-[#5597a0] px-6 py-8 text-white">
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
          sizes="(max-width: 768px) 175px, 211px"
          className="object-contain object-bottom"
        />
      </div>
    </article>
  );
}
