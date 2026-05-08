import { Metadata } from "next";
import DiscoveryWizard from "@/components/DiscoveryWizard";

export const metadata: Metadata = {
  title: "Contact | Top Luxury Interior Design Firm Dhaka",
  description: "Start your project discovery. Reach out to the premium interior design studio serving Gulshan, Banani, and Baridhara.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div>
          <h1 className="text-5xl md:text-7xl font-serif mb-8">Let&apos;s Talk</h1>
          <p className="text-xl font-sans text-gray-600 mb-16 max-w-md">
            Our Dhaka studio selectively takes on projects that align with our ethos of tactile minimalism and understated luxury.
          </p>
          
          <div className="space-y-12">
            <div>
              <h3 className="text-sm font-sans tracking-widest uppercase text-gray-500 mb-2">Studio</h3>
              <p className="text-lg font-serif">
                Gulshan Avenue<br />
                Dhaka 1212, Bangladesh
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-sans tracking-widest uppercase text-gray-500 mb-2">Inquiries</h3>
              <p className="text-lg font-serif">
                hello@studioname.com<br />
                +880 1700 000 000
              </p>
            </div>
          </div>
        </div>

        {/* Discovery Wizard */}
        <div className="pt-8">
          <DiscoveryWizard />
        </div>

      </div>
    </main>
  );
}
