
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, TestTube, Target, Heart, Snowflake, CheckCircle } from "lucide-react";
import { services } from "@/lib/data";
import Link from "next/link";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  TestTube,
  Target,
  Heart,
  Snowflake,
};

export default function Services() {
  return (
    <>
      {/* <section className="py-16 md:py-24 bg-gradient-to-b from-brand-green-soft/50 to-background"> */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-green-400 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge className="mb-4 bg-brand-green-soft text-brand-green-deep border-0">
              Our Services
            </Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-services-page-heading">
              Comprehensive Fertility Treatments
            </h1>
            <p className="text-lg text-muted-foreground">
              From initial evaluation to successful pregnancy, we offer a complete range of 
              fertility solutions tailored to your unique needs and circumstances.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-8">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || TestTube;
              const isEven = index % 2 === 0;

              return (
                <Card
                  key={service.id}
                  className="overflow-hidden border-border/50"
                  data-testid={`card-service-detail-${service.id}`}
                >
                  <CardContent className="p-0">
                    <div className={`grid grid-cols-1 lg:grid-cols-2 ${isEven ? "" : "lg:grid-flow-dense"}`}>
                      <div className={`p-8 md:p-10 space-y-6 ${isEven ? "" : "lg:col-start-2"}`}>
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep">
                            <IconComponent className="h-7 w-7" />
                          </div>
                          <div>
                            <h2 className="font-heading text-2xl font-bold text-foreground">
                              {service.name}
                            </h2>
                            {service.successRate && (
                              <Badge variant="secondary" className="mt-1">
                                Success Rate: {service.successRate}
                              </Badge>
                            )}
                          </div>
                        </div>

                        <p className="text-muted-foreground">
                          {service.fullDescription}
                        </p>

                        <div className="space-y-3">
                          <h4 className="font-medium text-foreground">Who is this for?</h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {service.forWhom.slice(0, 4).map((item: string, i: number) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-brand-green-leaf mt-0.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
                          <div className="text-center sm:text-left">
                            <p className="text-sm text-muted-foreground">Starting from</p>
                            <p className="text-2xl font-bold text-brand-green-deep">
                              {service.costRange.split(" - ")[0]}
                            </p>
                          </div>
                          <Link href={`/services/${service.id}`}>
                            <Button className="bg-brand-green-deep gap-2" data-testid={`button-view-${service.id}`}>
                              View Details
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </div>

                      <div className={`bg-gradient-to-br from-brand-green-soft to-brand-orange-pastel/30 p-8 md:p-10 ${isEven ? "" : "lg:col-start-1"}`}>
                        <div className="space-y-4">
                          <h4 className="font-heading font-semibold text-foreground">
                            What's Included
                          </h4>
                          <ul className="space-y-2">
                            {service.inclusions.map((item: string, i: number) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-brand-green-deep mt-0.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-green-soft/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Not Sure Which Treatment is Right for You?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Take our free fertility assessment quiz to get a personalized recommendation 
            based on your unique situation.
          </p>
          <Link href="/quiz">
            <Button size="lg" className="bg-brand-orange-sun gap-2" data-testid="button-services-quiz">
              Take Free Assessment
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
