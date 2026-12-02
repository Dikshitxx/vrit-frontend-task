import Image from "next/image";

export default function GetMentored() {
  return (
    <article className="relative h-[341px] w-full overflow-hidden rounded-[2rem] bg-[#6d62a6] px-6 py-8 text-white">
      <div className="relative z-20 ml-[38%] text-right">
        <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
          Get Mentored &amp; Supported
        </h2>
        <p className="mt-5 text-base leading-7 sm:text-lg sm:leading-8">
          Get guidance and support from experienced mentors.
        </p>
      </div>

      <div className="pointer-events-none absolute -bottom-6 -left-4 z-10 h-[225px] w-[245px] sm:-left-5 sm:h-[235px] sm:w-[256px] lg:h-[250px] lg:w-[276px]">
        <Image
          src="/mentor.png"
          alt=""
          fill
          sizes="(max-width: 768px) 245px, 276px"
          className="card-image-float object-contain object-bottom"
        />
      </div>
    </article>
  );
}
