'use client'
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Phone, Leaf } from "lucide-react";
import { centerInfo } from "@/lib/data";
import { usePathname } from "next/navigation";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/ivf-timeline", label: "IVF Journey" },
  { href: "/cost", label: "Pricing" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const location=usePathname()
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-deep">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold text-brand-green-deep" data-testid="text-brand-name">
              Prakriti
            </span>
            <span className="text-xs text-muted-foreground -mt-1">Fertility Center</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button
                variant="ghost"
                size="sm"
                className={`text-sm font-medium ${
                  location === link.href
                    ? "bg-brand-green-soft text-brand-green-deep"
                    : "text-muted-foreground"
                }`}
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${centerInfo.phone}`} className="hidden md:flex">
            <Button variant="outline" size="sm" className="gap-2" data-testid="button-call">
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">{centerInfo.phone}</span>
              <span className="xl:hidden">Call</span>
            </Button>
          </a>
          <Link href="/quiz">
            <Button
              size="sm"
              className="bg-brand-orange-sun text-white border-brand-orange-sun"
              data-testid="button-quiz-cta"
            >
              Free Assessment
            </Button>
          </Link>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px]">
              <div className="flex flex-col gap-6 mt-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-deep">
                    <Leaf className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-heading text-lg font-bold text-brand-green-deep">
                      Prakriti
                    </span>
                    <span className="text-xs text-muted-foreground -mt-1">Fertility Center</span>
                  </div>
                </div>
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                      <Button
                        variant="ghost"
                        className={`w-full justify-start text-base ${
                          location === link.href
                            ? "bg-brand-green-soft text-brand-green-deep"
                            : "text-foreground"
                        }`}
                        data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {link.label}
                      </Button>
                    </Link>
                  ))}
                </nav>
                <div className="flex flex-col gap-3 pt-4 border-t">
                  <a href={`tel:${centerInfo.phone}`}>
                    <Button variant="outline" className="w-full gap-2" data-testid="button-mobile-call">
                      <Phone className="h-4 w-4" />
                      {centerInfo.phone}
                    </Button>
                  </a>
                  <Link href="/quiz" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-brand-orange-sun text-white border-brand-orange-sun" data-testid="button-mobile-quiz">
                      Free Fertility Assessment
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
