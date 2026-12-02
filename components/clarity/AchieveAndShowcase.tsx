import Image from "next/image";

export default function AchieveAndShowcase() {
  return (
    <article className="relative h-[341px] w-full overflow-hidden rounded-[2rem] bg-[#8b72b8] px-6 py-8 text-white">
      <div className="relative z-20 mr-[34%]">
        <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
          Achieve &amp; Showcase
        </h2>
        <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8">
          Celebrate your progress and share what you have created.
        </p>
      </div>

      <div className="pointer-events-none absolute -bottom-6 -right-5 z-10 h-[270px] w-[213px] sm:-right-6 sm:h-[290px] sm:w-[230px] lg:h-[300px] lg:w-[244px]">
        <Image
          src="/Job.png"
          alt=""
          fill
          sizes="(max-width: 768px) 213px, 244px"
          className="card-image-float object-contain object-bottom"
        />
      </div>
    </article>
  );
}
