import { centerInfo } from "@/lib/data";
import { Users, Baby, TrendingUp, Heart } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: `${centerInfo.stats.yearsExperience}+`,
    label: "Years Experience",
    color: "text-brand-green-leaf",
  },
  {
    icon: Baby,
    value: `${centerInfo.stats.successfulPregnancies.toLocaleString()}+`,
    label: "Successful Pregnancies",
    color: "text-brand-orange-sun",
  },
  {
    icon: TrendingUp,
    value: centerInfo.stats.successRate,
    label: "Success Rate",
    color: "text-brand-green-deep",
  },
  {
    icon: Heart,
    value: `${centerInfo.stats.happyFamilies.toLocaleString()}+`,
    label: "Happy Families",
    color: "text-brand-green-leaf",
  },
];

export function StatsSection() {
  return (
    <section className="py-12 md:py-16 bg-brand-green-soft/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-2"
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className={`p-3 rounded-xl bg-white shadow-sm ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <span className="font-heading text-3xl md:text-4xl font-bold text-brand-green-deep">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
