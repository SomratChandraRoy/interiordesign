import { Metadata } from "next";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import DiscoveryWizard from "@/components/DiscoveryWizard";

export const metadata: Metadata = {
  title: "The Work | Turnkey Solutions | Studio Name",
  description: "Experience the transformation. From raw space to tactile minimalism. Premium Interior Design in Dhaka.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <h1 className="text-5xl md:text-8xl font-serif mb-8">The Work</h1>
          <p className="text-xl md:text-2xl font-sans text-gray-600 leading-relaxed">
            We don&apos;t just design spaces; we architect silence and splendor. Our turnkey solutions handle everything from structural modifications to the final placement of curated art pieces.
          </p>
        </div>

        {/* Turnkey Solutions Breakdown */}
        <section className="mb-32">
          <h2 className="text-3xl font-serif mb-12 border-b border-gray-200 pb-4">Turnkey Solutions Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <span className="text-accent text-sm font-sans tracking-widest uppercase mb-4 block">Phase 1</span>
              <h3 className="text-2xl font-serif mb-4">Spatial Architecture</h3>
              <p className="text-gray-600">Reimagining floor plans to maximize natural light and flow. Essential for high-end Gulshan properties where space is the ultimate luxury.</p>
            </div>
            <div>
              <span className="text-accent text-sm font-sans tracking-widest uppercase mb-4 block">Phase 2</span>
              <h3 className="text-2xl font-serif mb-4">Material Selection</h3>
              <p className="text-gray-600">Sourcing imported Italian marble, custom-milled oak, and bespoke lighting fixtures to achieve the &apos;Tactile Minimalism&apos; aesthetic.</p>
            </div>
            <div>
              <span className="text-accent text-sm font-sans tracking-widest uppercase mb-4 block">Phase 3</span>
              <h3 className="text-2xl font-serif mb-4">Execution & Styling</h3>
              <p className="text-gray-600">Flawless construction managed by our in-house engineers, culminating in detailed interior styling before the final handover.</p>
            </div>
          </div>
        </section>

        {/* Before & After Interactive Element */}
        <section className="mb-32">
          <h2 className="text-3xl font-serif mb-12 text-center">The Transformation</h2>
          <div className="max-w-5xl mx-auto">
            <BeforeAfterSlider />
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-foreground text-background rounded-3xl px-6 md:px-16 text-center">
          <h2 className="text-4xl md:text-6xl font-serif mb-8">Ready to Transform Your Space?</h2>
          <p className="text-lg text-background/70 mb-12 max-w-2xl mx-auto">
            Begin the journey to your bespoke interior. Our discovery process is designed to align our vision with your luxury lifestyle.
          </p>
          <div className="text-left bg-background text-foreground p-8 rounded-2xl max-w-3xl mx-auto shadow-2xl">
            <DiscoveryWizard />
          </div>
        </section>

      </div>
    </main>
  );
}
