import Image from "next/image";

export default function AchieveAndShowcase() {
  return (
    <article className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[#8b72b8] px-6 py-8 text-white sm:min-h-[400px] sm:px-8 sm:py-10 lg:min-h-[420px]">
      <div className="relative z-20 mr-[34%]">
        <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
          Achieve &amp; Showcase
        </h2>
        <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8">
          Celebrate your progress and share what you have created.
        </p>
      </div>

      <div className="pointer-events-none absolute -bottom-6 -right-5 z-10 h-[285px] w-[225px] sm:-right-6 sm:h-[340px] sm:w-[270px] lg:h-[370px] lg:w-[300px]">
        <Image
          src="/Job.png"
          alt=""
          fill
          sizes="(max-width: 768px) 225px, 300px"
          className="object-contain object-bottom"
        />
      </div>
    </article>
  );
}
