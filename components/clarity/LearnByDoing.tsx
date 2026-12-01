import Image from "next/image";

export default function LearnByDoing() {
  return (
    <article className="relative min-h-[360px] rounded-[2rem] bg-[#5597a0] px-6 py-8 text-white sm:min-h-[400px] sm:px-8 sm:py-10 lg:min-h-[420px]">
      <div className="relative z-20 mr-[32%]">
        <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
          Learn by Doing
        </h2>
        <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8">
          Build practical skills through hands-on projects.
        </p>
      </div>

      <div className="pointer-events-none absolute -bottom-8 -right-4 z-10 h-[285px] w-[185px] sm:-right-6 sm:h-[350px] sm:w-[230px] lg:h-[385px] lg:w-[260px]">
        <Image
          src="/Doinng.png"
          alt=""
          fill
          sizes="(max-width: 768px) 185px, 260px"
          className="object-contain object-bottom"
        />
      </div>
    </article>
  );
}
