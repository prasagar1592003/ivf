
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/public/fertility_clinic_hero_couple.png";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative border min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-green-500" /> */}
      <div className="absolute inset-0 bg-gradient-to from-brand-green-deep/90 via-brand-green-deep/75 to-brand-green-deep/50" />
      <div className="absolute inset-0 bg-gradient-to from-brand-green-deep/40 to-transparent" />
      <div className="container relative z-10 mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-brand-green-leaf animate-pulse" />
            <span className="text-sm font-medium text-white/90">Trusted by 5,000+ families</span>
          </div>
          
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight" data-testid="text-hero-headline">
            Your Journey to{" "}
            <span className="text-brand-green-leaf">Parenthood</span>{" "}
            Starts Here
          </h1>
          
          <p className="text-lg md:text-xl text-white/85 leading-relaxed max-w-xl" data-testid="text-hero-subheadline">
            Experience world-class fertility care with compassion and expertise. 
            Our advanced treatments and dedicated team are here to help you build the family you've always dreamed of.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
            <Link href="/quiz">
              <Button
                size="lg"
                className="bg-brand-orange-sun text-white border-brand-orange-sun gap-2 text-base px-6"
                data-testid="button-hero-assessment"
              >
                Take Free Assessment
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 bg-white/10 text-white backdrop-blur-sm gap-2 text-base px-6"
                data-testid="button-hero-learn-more"
              >
                <Play className="h-4 w-4" />
                Learn About Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
