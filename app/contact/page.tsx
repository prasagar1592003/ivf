"use client"
import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import { Phone, Mail, MapPin, Clock, Send, Video } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { centerInfo } from "@/lib/data";
// import type { InsertContactInquiry } from "@shared/schema";
import { useToast } from "@/lib/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<any>({
    name: "",
    email: "",
    phone: "",
    message: "",
    preferredContact: "phone",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "We'll get back to you within 24 hours.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          preferredContact: "phone",
        });
      } else {
        throw new Error("Failed to send");
      }
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${centerInfo.whatsapp}?text=${encodeURIComponent(
    "Hello! I would like to schedule a consultation at Prakriti Fertility Center."
  )}`;

  return (
    <>
      <section className="py-12 md:py-16 bg-gradient-to-b from-brand-green-soft/50 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <Badge className="mb-4 bg-brand-green-soft text-brand-green-deep border-0">
              Contact Us
            </Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-contact-heading">
              Let's Start Your Journey
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions or ready to schedule a consultation? We're here to help you every step of the way.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          data-testid="input-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        data-testid="input-email"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Your Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your situation and how we can help..."
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        data-testid="input-message"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label>Preferred Contact Method</Label>
                      <RadioGroup
                        value={formData.preferredContact}
                        onValueChange={(value) =>
                          setFormData({ ...formData, preferredContact: value as "phone" | "email" | "whatsapp" })
                        }
                        className="flex flex-wrap gap-4"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="phone" id="phone-pref" data-testid="radio-phone" />
                          <Label htmlFor="phone-pref" className="cursor-pointer">Phone Call</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="email" id="email-pref" data-testid="radio-email" />
                          <Label htmlFor="email-pref" className="cursor-pointer">Email</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="whatsapp" id="whatsapp-pref" data-testid="radio-whatsapp" />
                          <Label htmlFor="whatsapp-pref" className="cursor-pointer">WhatsApp</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-brand-green-deep gap-2"
                      disabled={isSubmitting}
                      data-testid="button-submit-contact"
                    >
                      <Send className="h-4 w-4" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="border-brand-orange-sun/30 bg-brand-orange-pastel/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange-sun text-white">
                      <Video className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">Virtual Consultation</h3>
                      <p className="text-sm text-muted-foreground">
                        Can't visit in person? Schedule a video consultation with our specialists.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-semibold text-foreground">
                  Get in Touch
                </h2>

                <div className="space-y-4">
                  <a
                    href={`tel:${centerInfo.phone}`}
                    className="flex items-start gap-4 p-4 rounded-lg bg-brand-green-soft/50 transition-colors hover:bg-brand-green-soft"
                    data-testid="link-contact-phone"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-deep text-white">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground">{centerInfo.phone}</p>
                    </div>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-lg bg-brand-green-soft/50 transition-colors hover:bg-brand-green-soft"
                    data-testid="link-contact-whatsapp"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white">
                      <SiWhatsapp className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">WhatsApp</p>
                      <p className="text-muted-foreground">Chat with us instantly</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${centerInfo.email}`}
                    className="flex items-start gap-4 p-4 rounded-lg bg-brand-green-soft/50 transition-colors hover:bg-brand-green-soft"
                    data-testid="link-contact-email"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-deep text-white">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">{centerInfo.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-4 rounded-lg bg-brand-green-soft/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-deep text-white">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Address</p>
                      <p className="text-muted-foreground">{centerInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-lg bg-brand-green-soft/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-deep text-white">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Working Hours</p>
                      <p className="text-muted-foreground">{centerInfo.workingHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden shadow-lg h-[300px]">
                <iframe
                  src={centerInfo.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Prakriti Fertility Center Location"
                  data-testid="map-embed"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
