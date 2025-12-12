"use client"

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-sm font-semibold text-brand-green-leaf mb-2">
            Success Stories
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-testimonials-heading">
            Families We've Helped Create
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from real families who found hope and happiness through our care.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-border/50 bg-gradient-to-br from-brand-green-soft/50 to-brand-orange-pastel/30">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col items-center text-center space-y-6">
                <Quote className="h-12 w-12 text-brand-green-leaf/30" />
                
                <p className="text-lg md:text-xl text-foreground leading-relaxed max-w-2xl" data-testid={`text-testimonial-quote-${currentIndex}`}>
                  "{testimonials[currentIndex].quote}"
                </p>

                <div className="flex items-center gap-1 pt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-brand-orange-sun text-brand-orange-sun" />
                  ))}
                </div>

                <div className="flex flex-col items-center gap-3 pt-4">
                  <Avatar className="h-16 w-16 border-2 border-white shadow-md">
                    <AvatarFallback className="bg-brand-green-deep text-white text-lg font-semibold">
                      {testimonials[currentIndex].patientName.split(" ")[0][0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-center">
                    <p className="font-semibold text-foreground">
                      {testimonials[currentIndex].patientName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].treatment} • {testimonials[currentIndex].outcome}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevTestimonial}
                    className="rounded-full"
                    data-testid="button-testimonial-prev"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 w-2 rounded-full transition-colors ${
                          index === currentIndex
                            ? "bg-brand-green-deep"
                            : "bg-brand-green-deep/20"
                        }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                        data-testid={`button-testimonial-dot-${index}`}
                      />
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextTestimonial}
                    className="rounded-full"
                    data-testid="button-testimonial-next"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className={`border-border/50 transition-opacity ${
                index === currentIndex ? "ring-2 ring-brand-green-leaf/50" : ""
              }`}
              data-testid={`card-testimonial-preview-${index}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-brand-green-soft text-brand-green-deep text-sm">
                      {testimonial.patientName.split(" ")[0][0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground truncate">
                      {testimonial.patientName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Age {testimonial.age} • {testimonial.treatment}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-3 line-clamp-3">
                  "{testimonial.quote.substring(0, 100)}..."
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
