import
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, ArrowLeft, CheckCircle, Clock, HeartPulse, ClipboardList, TestTube, Target, Heart, Snowflake } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { services, centerInfo } from "@/lib/data";
import Link from "next/link";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  TestTube,
  Target,
  Heart,
  Snowflake,
};

export default function ServiceDetail() {
//   const [, params] = pathnamse("/services/:id");
//   const serviceId = params?.id;
  
//   const service = services.find((s) => s.id === serviceId);

//   if (!service) {
//     return (
//       <>
//         <div className="container mx-auto px-4 py-24 text-center">
//           <h1 className="font-heading text-3xl font-bold mb-4">Service Not Found</h1>
//           <p className="text-muted-foreground mb-8">
//             The service you're looking for doesn't exist.
//           </p>
//           <Link href="/services">
//             <Button>
//               <ArrowLeft className="h-4 w-4 mr-2" />
//               Back to Services
//             </Button>
//           </Link>
//         </div>
//       </>
//     );
//   }

//   const IconComponent = iconMap[service.icon] || TestTube;
  const whatsappUrl = `https://wa.me/${centerInfo.whatsapp}?text=${encodeURIComponent(
    `Hello! I would like to learn more about ${service.name} at Prakriti Fertility Center.`
  )}`;

  return (
    <>
      <section className="py-12 md:py-16 bg-gradient-to-b from-brand-green-soft/50 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <Link href="/services">
            <Button variant="ghost" size="sm" className="mb-6 gap-2" data-testid="button-back-services">
              <ArrowLeft className="h-4 w-4" />
              All Services
            </Button>
          </Link>

          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-green-deep text-white">
              <IconComponent className="h-8 w-8" />
            </div>
            <div>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-service-name">
                {service.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3">
                {service.successRate && (
                  <Badge className="bg-brand-green-soft text-brand-green-deep border-0">
                    Success Rate: {service.successRate}
                  </Badge>
                )}
                <Badge variant="outline">{service.costRange}</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>

              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                    Who is This Treatment For?
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.forWhom.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <CheckCircle className="h-5 w-5 text-brand-green-leaf mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <h3 className="font-heading text-2xl font-semibold text-foreground" data-testid="text-process-heading">
                  The {service.name} Process
                </h3>
                
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
                  
                  <div className="space-y-6">
                    {service.process.map((step, index) => (
                      <div key={index} className="relative pl-0 md:pl-12" data-testid={`step-${index}`}>
                        <div className="absolute left-0 top-0 hidden md:flex h-8 w-8 items-center justify-center rounded-full bg-brand-green-deep text-white text-sm font-semibold">
                          {index + 1}
                        </div>
                        
                        <Card className="border-border/50">
                          <CardContent className="p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4">
                              <Badge variant="secondary" className="w-fit">
                                <Clock className="h-3 w-3 mr-1" />
                                {step.day}
                              </Badge>
                              <h4 className="font-heading font-semibold text-lg text-foreground">
                                {step.title}
                              </h4>
                            </div>
                            
                            <p className="text-muted-foreground mb-4">
                              {step.description}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="bg-brand-orange-pastel/30 rounded-lg p-4">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                                  <HeartPulse className="h-4 w-4 text-brand-orange-sun" />
                                  What You'll Feel
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {step.whatYouFeel}
                                </p>
                              </div>
                              <div className="bg-brand-green-soft/50 rounded-lg p-4">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                                  <ClipboardList className="h-4 w-4 text-brand-green-deep" />
                                  What To Do
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {step.whatToDo}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {service.faqs.length > 0 && (
                <div className="space-y-6">
                  <h3 className="font-heading text-2xl font-semibold text-foreground">
                    Frequently Asked Questions
                  </h3>
                  <Accordion type="single" collapsible className="space-y-3">
                    {service.faqs.map((faq) => (
                      <AccordionItem
                        key={faq.id}
                        value={faq.id}
                        className="border rounded-lg px-4"
                        data-testid={`faq-${faq.id}`}
                      >
                        <AccordionTrigger className="text-left hover:no-underline py-4">
                          <span className="font-medium">{faq.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <Card className="sticky top-24 border-border/50">
                <CardContent className="p-6 space-y-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Treatment Cost</p>
                    <p className="font-heading text-2xl font-bold text-brand-green-deep">
                      {service.costRange}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-foreground mb-3">What's Included:</p>
                    <ul className="space-y-2">
                      {service.inclusions.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-brand-green-leaf mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 pt-4 border-t">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <Button className="w-full bg-brand-orange-sun gap-2" data-testid="button-service-whatsapp">
                        <SiWhatsapp className="h-5 w-5" />
                        Discuss with Specialist
                      </Button>
                    </a>
                    <Link href="/contact">
                      <Button variant="outline" className="w-full" data-testid="button-service-contact">
                        Book Consultation
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
