import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  
  return {
    title: `${title} | Studio Name`,
    description: `Detailed case study for ${title}. Modern Minimalist Design by Top Luxury Interior Design Firm Dhaka.`,
    alternates: {
      canonical: `/portfolio/${resolvedParams.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());

  return (
    <main className="min-h-screen pt-32 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl md:text-8xl font-serif mb-6">{title}</h1>
        <div className="flex gap-8 text-sm uppercase tracking-widest font-sans border-b border-gray-200 pb-8 mb-16">
          <div>
            <span className="text-gray-500 block mb-1">Location</span>
            <span>Dhaka, BD</span>
          </div>
          <div>
            <span className="text-gray-500 block mb-1">Area</span>
            <span>4,500 sq ft</span>
          </div>
          <div>
            <span className="text-gray-500 block mb-1">Status</span>
            <span>Completed 2026</span>
          </div>
        </div>

        <div className="aspect-video w-full bg-gray-200 rounded-xl mb-16 relative overflow-hidden">
          {/* Main Cover Image placeholder */}
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            [Image: Modern Minimalist Living Room in a {title} - Studio Name]
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h3 className="text-2xl font-serif mb-4">The Challenge</h3>
            <p className="text-gray-600">
              Transforming this space required a delicate balance between raw minimalist aesthetics and the undeniable requirement for tactile luxury suited for the Dhaka market.
            </p>
          </div>
          <div className="md:col-span-8 grid grid-cols-2 gap-6">
            <div className="aspect-square bg-gray-200 rounded-xl relative">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm text-center p-4">
                [Alt: Detail shot of custom millwork]
              </div>
            </div>
            <div className="aspect-square bg-gray-200 rounded-xl relative">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm text-center p-4">
                [Alt: Wide shot of the living area]
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
