
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, HeartPulse, ClipboardList, Calendar, Syringe, FlaskConical, Baby, TestTube } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { centerInfo } from "@/lib/data";
import Link from "next/link";

const timelineSteps = [
  {
    phase: "Phase 1",
    day: "Day 1-12",
    title: "Ovarian Stimulation",
    icon: Syringe,
    color: "bg-brand-green-soft text-brand-green-deep",
    description: "Daily hormone injections stimulate your ovaries to produce multiple eggs instead of the usual one per cycle.",
    whatYouFeel: [
      "Mild bloating as ovaries respond",
      "Occasional mood swings from hormones",
      "Tenderness near ovaries",
      "Most women continue normal activities",
    ],
    whatToDo: [
      "Take medications at the same time daily",
      "Attend monitoring appointments (every 2-3 days)",
      "Stay well hydrated (2-3 liters water)",
      "Avoid strenuous exercise",
      "Eat protein-rich foods",
    ],
  },
  {
    phase: "Phase 2",
    day: "Day 13-14",
    title: "Egg Retrieval",
    icon: FlaskConical,
    color: "bg-brand-orange-pastel text-brand-orange-sun",
    description: "A minor procedure under sedation where eggs are collected from your ovaries using ultrasound guidance.",
    whatYouFeel: [
      "Procedure takes only 20-30 minutes",
      "You'll be sedated and comfortable",
      "Mild cramping afterward (like period pain)",
      "Some spotting is normal",
    ],
    whatToDo: [
      "Fast from midnight before the procedure",
      "Arrange for someone to drive you home",
      "Take the day off to rest",
      "Take prescribed pain medication if needed",
      "Avoid baths (showers only) for 24 hours",
    ],
  },
  {
    phase: "Phase 3",
    day: "Day 14-19",
    title: "Fertilization & Embryo Development",
    icon: TestTube,
    color: "bg-brand-green-soft text-brand-green-deep",
    description: "Eggs are fertilized with sperm in our advanced laboratory. Embryos are carefully monitored as they develop over 5 days.",
    whatYouFeel: [
      "This happens in our laboratory",
      "You can relax at home during this time",
      "Anticipation and hope are natural",
      "Our team provides daily updates",
    ],
    whatToDo: [
      "Rest and recover from retrieval",
      "Continue taking prescribed medications",
      "Wait for daily embryo updates from our team",
      "Prepare emotionally for transfer",
      "Practice relaxation techniques",
    ],
  },
  {
    phase: "Phase 4",
    day: "Day 19-20",
    title: "Embryo Transfer",
    icon: Baby,
    color: "bg-brand-orange-pastel text-brand-orange-sun",
    description: "The healthiest embryo(s) are carefully transferred to your uterus in a simple, painless procedure.",
    whatYouFeel: [
      "Similar to a pap smear",
      "No anesthesia needed",
      "You may feel slight pressure",
      "Procedure takes about 15 minutes",
      "You'll see the transfer on ultrasound",
    ],
    whatToDo: [
      "Come with a moderately full bladder",
      "Relax during the procedure",
      "Rest for 24-48 hours afterward",
      "Avoid heavy lifting for a week",
      "Continue all prescribed medications",
    ],
  },
  {
    phase: "Phase 5",
    day: "Day 35 (2 weeks after transfer)",
    title: "Pregnancy Test",
    icon: HeartPulse,
    color: "bg-brand-green-leaf text-white",
    description: "A blood test confirms whether implantation was successful and you are pregnant.",
    whatYouFeel: [
      "Anticipation and hope",
      "This is an emotional time",
      "Some experience early pregnancy symptoms",
      "Anxiety is completely normal",
    ],
    whatToDo: [
      "Continue all medications until test",
      "Avoid home pregnancy tests (can be inaccurate)",
      "Stay occupied to manage the wait",
      "Prepare emotionally for any outcome",
      "Our counselors are available for support",
    ],
  },
];

export default function IVFTimeline() {
  const whatsappUrl = `https://wa.me/${centerInfo.whatsapp}?text=${encodeURIComponent(
    "Hello! I would like to learn more about the IVF process at Prakriti Fertility Center."
  )}`;

  return (
    <>
      <section className="py-12 md:py-16 bg-gradient-to-b from-brand-green-soft/50 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-4 bg-brand-green-soft text-brand-green-deep border-0">
              IVF Journey
            </Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-timeline-heading">
              Your IVF Journey, Day by Day
            </h1>
            <p className="text-lg text-muted-foreground">
              Understanding what to expect at each stage helps reduce anxiety and prepares you for success. Here's your complete guide to the IVF process.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-1/2" />

              <div className="space-y-8 md:space-y-12">
                {timelineSteps.map((step, index) => {
                  const isEven = index % 2 === 0;
                  const IconComponent = step.icon;

                  return (
                    <div
                      key={index}
                      className={`relative flex flex-col md:flex-row ${
                        isEven ? "md:flex-row" : "md:flex-row-reverse"
                      } items-start gap-4 md:gap-8`}
                      data-testid={`timeline-step-${index}`}
                    >
                      <div
                        className={`absolute left-8 md:left-1/2 transform -translate-x-1/2 flex h-16 w-16 items-center justify-center rounded-full ${step.color} z-10`}
                      >
                        <IconComponent className="h-7 w-7" />
                      </div>

                      <div className={`w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                        <Card className="border-border/50">
                          <CardContent className="p-6">
                            <div className={`flex items-center gap-3 mb-4 ${isEven ? "md:justify-end" : ""}`}>
                              <Badge variant="secondary">{step.phase}</Badge>
                              <Badge variant="outline" className="gap-1">
                                <Calendar className="h-3 w-3" />
                                {step.day}
                              </Badge>
                            </div>

                            <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                              {step.title}
                            </h3>

                            <p className="text-muted-foreground mb-6">
                              {step.description}
                            </p>

                            <div className="grid grid-cols-1 gap-4">
                              <div className="bg-brand-orange-pastel/30 rounded-lg p-4">
                                <div className={`flex items-center gap-2 text-sm font-medium text-foreground mb-3 ${isEven ? "md:justify-end" : ""}`}>
                                  <HeartPulse className="h-4 w-4 text-brand-orange-sun" />
                                  What You'll Feel
                                </div>
                                <ul className={`space-y-1.5 ${isEven ? "md:text-right" : ""}`}>
                                  {step.whatYouFeel.map((item, i) => (
                                    <li key={i} className="text-sm text-muted-foreground">
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="bg-brand-green-soft/50 rounded-lg p-4">
                                <div className={`flex items-center gap-2 text-sm font-medium text-foreground mb-3 ${isEven ? "md:justify-end" : ""}`}>
                                  <ClipboardList className="h-4 w-4 text-brand-green-deep" />
                                  What To Do
                                </div>
                                <ul className={`space-y-1.5 ${isEven ? "md:text-right" : ""}`}>
                                  {step.whatToDo.map((item, i) => (
                                    <li key={i} className="text-sm text-muted-foreground">
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="hidden md:block w-1/2" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-green-soft/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Begin Your IVF Journey?
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Our team is here to guide you through every step. Schedule a consultation to create your personalized treatment plan.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/quiz">
              <Button size="lg" className="bg-brand-orange-sun gap-2" data-testid="button-timeline-quiz">
                Take Free Assessment
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="gap-2" data-testid="button-timeline-whatsapp">
                <SiWhatsapp className="h-5 w-5 text-[#25D366]" />
                Chat with Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
