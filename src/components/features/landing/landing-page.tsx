import { Hero } from "@/components/features/landing/hero";
import { FeaturesSection } from "@/components/features/landing/features-section";
import { HowItWorks } from "@/components/features/landing/how-it-works";

import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function LandingPage() {
    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black overflow-x-hidden">
            <Hero />
            <FeaturesSection />
            <HowItWorks />


            {/* CTA Banner */}
            <section className="py-40 px-6 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 pointer-events-none" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

                <div className="relative z-10 max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold mb-10 tracking-tight text-glow">
                        Get the <span className="text-primary">exposure</span> you always <span className="text-primary">needed</span>
                    </h2>
                    <Button asChild variant="neon" size="lg" className="text-xl px-12 py-8 rounded-full font-bold shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:shadow-[0_0_50px_rgba(0,240,255,0.6)]">
                        <Link href="/signup">
                            Start Showcasing
                        </Link>
                    </Button>
                </div>
            </section>

            <Footer />
        </div>
    );
}
