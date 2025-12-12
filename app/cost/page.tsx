
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, AlertCircle, ArrowRight, CreditCard, Landmark, Percent } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { pricingPackages, centerInfo } from "@/lib/data";
import Link from "next/link";

const comparisonData = [
  { feature: "Invasiveness", iui: "Minimal", ivf: "Moderate", icsi: "Moderate" },
  { feature: "Anesthesia Required", iui: "No", ivf: "Yes (sedation)", icsi: "Yes (sedation)" },
  { feature: "Average Duration", iui: "2-3 weeks", ivf: "4-6 weeks", icsi: "4-6 weeks" },
  { feature: "Success Rate (per cycle)", iui: "15-20%", ivf: "40-55%", icsi: "50-65%" },
  { feature: "Best For", iui: "Mild infertility", ivf: "Various causes", icsi: "Male factor" },
  { feature: "Starting Cost", iui: "₹15,000", ivf: "₹1,20,000", icsi: "₹1,40,000" },
];

export default function Cost() {
  const whatsappUrl = `https://wa.me/${centerInfo.whatsapp}?text=${encodeURIComponent(
    "Hello! I would like to discuss treatment costs and payment options at Prakriti Fertility Center."
  )}`;

  return (
    <>
      <section className="py-12 md:py-16 bg-gradient-to-b from-green-200 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-4 bg-brand-green-soft text-brand-green-deep border-0">
              Transparent Pricing
            </Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-cost-heading">
              Know Your Costs Upfront
            </h1>
            <p className="text-lg text-muted-foreground">
              We believe in complete transparency. Here's a clear breakdown of our treatment costs so you can plan with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPackages.map((pkg) => (
              <Card
                key={pkg.id}
                className={`relative border-border/50 ${pkg.isPopular ? "ring-2 ring-brand-green-leaf" : ""}`}
                data-testid={`card-pricing-${pkg.id}`}
              >
                {pkg.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-brand-green-leaf text-white border-0">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{pkg.treatment}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-3xl font-bold text-brand-green-deep">{pkg.basePrice}</p>
                    <p className="text-sm text-muted-foreground">Range: {pkg.priceRange}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-foreground">Includes:</p>
                    <ul className="space-y-2">
                      {pkg.inclusions.map((item:string, i:number) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-brand-green-leaf mt-0.5 " />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {pkg.additionalCosts.length > 0 && (
                    <div className="pt-4 border-t space-y-2">
                      <p className="text-xs font-medium text-muted-foreground">Additional costs may apply:</p>
                      <ul className="space-y-1">
                        {pkg.additionalCosts.map((item:string, i:number) => (
                          <li key={i} className="text-xs text-muted-foreground">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Link href="/contact">
                    <Button
                      className={`w-full ${pkg.isPopular ? "bg-brand-green-deep" : ""}`}
                      variant={pkg.isPopular ? "default" : "outline"}
                      data-testid={`button-pricing-${pkg.id}`}
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-brand-green-soft/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Treatment Comparison
            </h2>
            <p className="text-muted-foreground">
              Understand the differences between our main treatment options.
            </p>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Feature</TableHead>
                  <TableHead className="text-center">IUI</TableHead>
                  <TableHead className="text-center">IVF</TableHead>
                  <TableHead className="text-center">ICSI</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((row, index) => (
                  <TableRow key={index} data-testid={`row-comparison-${index}`}>
                    <TableCell className="font-medium">{row.feature}</TableCell>
                    <TableCell className="text-center">{row.iui}</TableCell>
                    <TableCell className="text-center">{row.ivf}</TableCell>
                    <TableCell className="text-center">{row.icsi}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Payment Options
            </h2>
            <p className="text-muted-foreground">
              We offer flexible payment solutions to make your treatment accessible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="border-border/50 text-center" data-testid="card-payment-emi">
              <CardContent className="p-6 space-y-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep mx-auto">
                  <Percent className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  0% EMI Options
                </h3>
                <p className="text-sm text-muted-foreground">
                  Split your payment into easy monthly installments with 0% interest for up to 12 months through partner banks.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center" data-testid="card-payment-insurance">
              <CardContent className="p-6 space-y-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep mx-auto">
                  <Landmark className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Insurance Accepted
                </h3>
                <p className="text-sm text-muted-foreground">
                  We work with major insurance providers and offer direct billing for select insurers. Check your coverage with us.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center" data-testid="card-payment-options">
              <CardContent className="p-6 space-y-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep mx-auto">
                  <CreditCard className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Multiple Payment Methods
                </h3>
                <p className="text-sm text-muted-foreground">
                  Pay via credit/debit cards, UPI, net banking, or bank transfer. Whatever works best for you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="border-brand-orange-sun/30 bg-brand-orange-pastel/20">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 text-brand-orange-sun flex-shrink-0 mt-1" />
                <div className="space-y-3">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    Be Aware of Hidden Costs at Other Centers
                  </h3>
                  <p className="text-muted-foreground">
                    When comparing prices, ask about:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-orange-sun" />
                      Consultation fees (often charged separately)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-orange-sun" />
                      Medication costs (can vary significantly)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-orange-sun" />
                      Monitoring scan charges
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-orange-sun" />
                      Anesthesia and facility fees
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-orange-sun" />
                      Embryo freezing and storage
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-orange-sun" />
                      Blood tests and lab work
                    </li>
                  </ul>
                  <p className="text-sm text-foreground font-medium pt-2">
                    At Prakriti, our packages are transparent and include most of these services.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-green-deep">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Have Questions About Costs?
          </h2>
          <p className="text-lg text-white/80 max-w-xl mx-auto mb-8">
            Our financial counselor is available to discuss payment plans and help you understand your options.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-brand-orange-sun gap-2" data-testid="button-cost-whatsapp">
                <SiWhatsapp className="h-5 w-5" />
                Chat About Pricing
              </Button>
            </a>
            <Link href="/quiz">
              <Button variant="outline" size="lg" className="border-white/30 bg-white/10 text-white gap-2" data-testid="button-cost-quiz">
                Get Personalized Estimate
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
