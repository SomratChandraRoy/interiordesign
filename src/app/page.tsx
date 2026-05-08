import Hero from "@/components/Hero";
import DiscoveryWizard from "@/components/DiscoveryWizard";
import ProcessScroll from "@/components/ProcessScroll";
import FlagshipProjects from "@/components/FlagshipProjects";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <ProcessScroll />
      <FlagshipProjects />

      <section className="py-32 bg-background px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-12">Project Discovery</h2>
          <DiscoveryWizard />
        </div>
      </section>
    </main>
  );
}
