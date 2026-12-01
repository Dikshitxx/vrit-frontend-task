import AchieveAndShowcase from "@/components/clarity/AchieveAndShowcase";
import GetMentored from "@/components/clarity/GetMentored";
import LearnByDoing from "@/components/clarity/LearnByDoing";
import StartWithClarity from "@/components/clarity/StartWithClarity";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto grid w-full max-w-[1213px] grid-cols-1 gap-x-[29px] gap-y-[40px] px-4 py-12 lg:grid-cols-2 lg:px-0">
        <StartWithClarity />
        <LearnByDoing />
        <GetMentored />
        <AchieveAndShowcase />
      </section>
    </main>
  );
}
