import AchieveAndShowcase from "@/components/clarity/AchieveAndShowcase";
import GetMentored from "@/components/clarity/GetMentored";
import LearnByDoing from "@/components/clarity/LearnByDoing";
import StartWithClarity from "@/components/clarity/StartWithClarity";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-12 sm:grid-cols-2">
        <StartWithClarity />
        <LearnByDoing />
        <GetMentored />
        <AchieveAndShowcase />
      </section>
    </main>
  );
}
