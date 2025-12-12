
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Calendar } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { centerInfo } from "@/lib/data";
import Link from "next/link";

export function CTASection() {
  const whatsappUrl = `https://wa.me/${centerInfo.whatsapp}?text=${encodeURIComponent(
    "Hello! I would like to schedule a consultation at Prakriti Fertility Center."
  )}`;

  return (
    <section className="py-16 md:py-24 bg-brand-green-leaf relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green-leaf rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange-sun rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white" data-testid="text-cta-heading">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-xl mx-auto">
            Take the first step toward building the family you've always dreamed of. 
            Our team is here to guide you every step of the way.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/quiz">
              <Button
                size="lg"
                className="bg-brand-orange-sun text-white border-brand-orange-sun gap-2 text-base w-full sm:w-auto"
                data-testid="button-cta-assessment"
              >
                Free Fertility Assessment
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 bg-white/10 text-white backdrop-blur-sm gap-2 text-base w-full sm:w-auto"
                data-testid="button-cta-whatsapp"
              >
                <SiWhatsapp className="h-5 w-5" />
                Chat with Us
              </Button>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 text-white/70">
            <a
              href={`tel:${centerInfo.phone}`}
              className="flex items-center gap-2 text-sm transition-colors hover:text-white"
            >
              <Phone className="h-4 w-4" />
              {centerInfo.phone}
            </a>
            <span className="hidden sm:block text-white/30">|</span>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4" />
              {centerInfo.workingHours}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
