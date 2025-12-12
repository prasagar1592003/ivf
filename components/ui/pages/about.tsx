import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Shield, Award, Microscope, Heart, Users, Building, CheckCircle } from "lucide-react";
import { doctors, centerInfo } from "@/lib/data";
import Image from "next/image";

const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    description: "We understand the emotional journey of fertility treatment and provide supportive, empathetic care throughout.",
  },
  {
    icon: Microscope,
    title: "Advanced Technology",
    description: "State-of-the-art laboratory equipment and the latest fertility techniques for the best possible outcomes.",
  },
  {
    icon: Users,
    title: "Personalized Approach",
    description: "Every treatment plan is tailored to your unique needs, because no two fertility journeys are the same.",
  },
  {
    icon: Shield,
    title: "Transparent Practice",
    description: "Clear communication about success rates, costs, and treatment options. No hidden surprises.",
  },
];

export default function About() {
  return (
    <div>
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${clinicExterior})` }}
        /> */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/95 via-green-200/85 to-green-500/70" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-white/10 text-white border-0">About Us</Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6" data-testid="text-about-heading">
              Bringing Hope to{" "}
              <span className="text-brand-green-leaf">Parenthood Dreams</span>
            </h1>
            <p className="text-lg text-white/85 leading-relaxed">
              Prakriti Fertility Center was founded with a simple mission: to provide world-class fertility care in a nurturing, nature-inspired environment that puts patients first.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block text-sm font-semibold text-brand-green-leaf">
                Our Story
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                Why Pushkar? Why Prakriti?
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The name "Prakriti" means "nature" in Sanskrit - reflecting our belief that fertility treatment should work in harmony with your body's natural processes.
                </p>
                <p>
                  Located in the serene town of Pushkar, our center offers something unique: world-class medical care in an environment that promotes healing and hope. Away from the chaos of big cities, our patients find peace during one of life's most important journeys.
                </p>
                <p>
                  Founded by Dr. Priya Sharma after 15 years at leading fertility centers across India and the UK, Prakriti brings together cutting-edge technology with the warmth and personal attention that every patient deserves.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src={'/ivf_laboratory_interior.png'}
                alt="Prakriti Fertility Center Laboratory"
                className="rounded-2xl shadow-xl w-full"
                data-testid="img-lab-interior"
               fill
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green-soft">
                    <Building className="h-6 w-6 text-brand-green-deep" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">State-of-the-Art</p>
                    <p className="text-sm text-muted-foreground">Laboratory Facilities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-green-soft/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-sm font-semibold text-brand-green-leaf mb-2">
              Our Values
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              What Guides Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-border/50" data-testid={`card-value-${index}`}>
                <CardContent className="p-6 text-center space-y-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep mx-auto">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-sm font-semibold text-brand-green-leaf mb-2">
              Our Team
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Specialists
            </h2>
            <p className="text-muted-foreground text-lg">
              Our team combines decades of experience with a genuine passion for helping families grow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="overflow-hidden border-border/50" data-testid={`card-doctor-detail-${doctor.id}`}>
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 sm:grid-cols-5">
                    <div className="sm:col-span-2 aspect-square sm:aspect-auto relative bg-brand-green-soft">
                      <Avatar className="w-full h-full rounded-none">
                        <Image
                         src="/male_fertility_doctor_portrait.png"
fill
                          alt={doctor.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="rounded-none text-5xl bg-brand-green-soft text-brand-green-deep">
                          {doctor.name.split(" ").map((n: string) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="sm:col-span-3 p-6 space-y-4">
                      <div>
                        <h3 className="font-heading text-xl font-semibold text-foreground">
                          {doctor.name}
                        </h3>
                        <p className="text-sm text-brand-green-deep font-medium">
                          {doctor.title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {doctor.specialization}
                        </p>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">
                        {doctor.bio}
                      </p>

                      <div className="space-y-2 pt-2">
                        <p className="text-sm font-medium text-foreground flex items-center gap-2">
                          <Award className="h-4 w-4 text-brand-orange-sun" />
                          Credentials
                        </p>
                        <ul className="space-y-1">
                          {doctor.credentials.map((cred:any, i: number) => (
                            <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                              <CheckCircle className="h-3 w-3 text-brand-green-leaf mt-0.5 flex-shrink-0" />
                              {cred}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-green-soft/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-sm font-semibold text-brand-green-leaf mb-2">
              Certifications
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Accredited Excellence
            </h2>
            <p className="text-muted-foreground text-lg">
              Our center meets the highest standards of quality and safety in fertility care.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {centerInfo.certifications.map((cert:any) => (
              <div
                key={cert}
                className="flex items-center gap-3 bg-white rounded-xl px-6 py-4 shadow-sm"
                data-testid={`badge-certification-${cert.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Shield className="h-8 w-8 text-brand-green-deep" />
                <div>
                  <p className="font-semibold text-foreground">{cert}</p>
                  <p className="text-xs text-muted-foreground">Certified</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </div>
  );
}
