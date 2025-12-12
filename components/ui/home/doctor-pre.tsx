
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Clock } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { doctors } from "@/lib/data";
import drPriyaImage from "@/public/male_fertility_doctor_portrait.png";
import drRajeshImage from "@/public/male_fertility_doctor_portrait.png";
import Link from "next/link";


// @ts-ignore
const doctorImages: Record<> = {
  "dr-sharma": drPriyaImage,
  "dr-kumar": drRajeshImage,
};

export function DoctorsPreview() {
  return (
    <section className="py-16 md:py-24 bg-brand-green-soft/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-sm font-semibold text-brand-green-leaf mb-2">
            Meet Our Experts
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-doctors-heading">
            Experienced Fertility Specialists
          </h2>
          <p className="text-muted-foreground text-lg">
            Our team of renowned fertility experts brings decades of experience and a compassionate approach to help you achieve your dream of parenthood.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {doctors.map((doctor) => (
            <Card
              key={doctor.id}
              className="overflow-hidden border-border/50"
              data-testid={`card-doctor-${doctor.id}`}
            >
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-2/5 aspect-square sm:aspect-auto relative bg-brand-green-soft">
                    <Avatar className="w-full h-full rounded-none">
                      <AvatarImage
                        src={doctorImages[doctor.id]}
                        alt={doctor.name}
                        className="object-cover"
                      />
                      <AvatarFallback className="rounded-none text-4xl bg-brand-green-soft text-brand-green-deep">
                        {doctor.name.split(" ").map((n: string) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="sm:w-3/5 p-6 space-y-4">
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-foreground">
                        {doctor.name}
                      </h3>
                      <p className="text-sm text-brand-green-deep font-medium">
                        {doctor.title}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {doctor.bio}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 text-brand-green-leaf" />
                        <span>{doctor.experience}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Award className="h-4 w-4 text-brand-orange-sun" />
                        <span>{doctor.credentials.length} credentials</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/about">
            <Button
              variant="outline"
              size="lg"
              className="gap-2"
              data-testid="button-meet-team"
            >
              Meet Our Full Team
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
