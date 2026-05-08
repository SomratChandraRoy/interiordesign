import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio | Studio Name",
  description: "Browse our flagship projects in Dhaka, Gulshan, and Banani.",
};

const projects = [
  { slug: "gulshan-penthouse", title: "Gulshan Penthouse", type: "Residential", span: "md:col-span-8" },
  { slug: "banani-headquarters", title: "Banani Headquarters", type: "Commercial", span: "md:col-span-4" },
  { slug: "dhanmondi-villa", title: "Dhanmondi Villa", type: "Residential", span: "md:col-span-5" },
  { slug: "baridhara-diplomatic", title: "Baridhara Diplomatic", type: "Commercial", span: "md:col-span-7" },
];

export default function PortfolioIndex() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-serif mb-8">Selected Work</h1>
        
        {/* Filtering */}
        <div className="flex gap-6 mb-16 text-sm uppercase tracking-widest font-sans border-b border-gray-200 pb-4">
          <button className="text-foreground border-b border-foreground pb-1">All</button>
          <button className="text-gray-400 hover:text-foreground transition-colors">Residential</button>
          <button className="text-gray-400 hover:text-foreground transition-colors">Commercial</button>
          <button className="text-gray-400 hover:text-foreground transition-colors">Landscape</button>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {projects.map((project, idx) => (
            <Link 
              key={idx} 
              href={`/portfolio/${project.slug}`}
              className={`${project.span} group block relative overflow-hidden rounded-xl bg-gray-100 min-h-[400px]`}
            >
              <div className="absolute inset-0 bg-foreground/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <div className="absolute bottom-6 left-6 z-20">
                <h3 className="text-2xl font-serif text-white">{project.title}</h3>
                <p className="text-white/80 text-sm uppercase tracking-widest font-sans">{project.type}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
