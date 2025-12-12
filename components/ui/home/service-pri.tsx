
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TestTube, Target, Heart, Snowflake } from "lucide-react";
import { services } from "@/lib/data";
import Link from "next/link";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  TestTube,
  Target,
  Heart,
  Snowflake,
};

export function ServicesPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-sm font-semibold text-brand-green-leaf mb-2">
            Our Services
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-services-heading">
            Comprehensive Fertility Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From initial consultation to successful pregnancy, we offer a complete range of fertility treatments tailored to your unique needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || TestTube;
            return (
              <Card
                key={service.id}
                className="group hover-elevate transition-all duration-300 border-border/50"
                data-testid={`card-service-${service.id}`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep transition-colors group-hover:bg-brand-green-deep group-hover:text-white">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {service.shortDescription}
                  </p>
                  <div className="pt-2">
                    <span className="text-sm font-semibold text-brand-green-deep">
                      {service.costRange}
                    </span>
                  </div>
                  <Link href={`/services/${service.id}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-between text-brand-green-deep mt-2"
                      data-testid={`button-learn-${service.id}`}
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/services">
            <Button
              variant="outline"
              size="lg"
              className="gap-2"
              data-testid="button-view-all-services"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
