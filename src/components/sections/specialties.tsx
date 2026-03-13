import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Heart, Baby, Dumbbell } from "lucide-react";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { SPECIALTIES } from "@/lib/constants";

const iconMap = {
  Droplets,
  Heart,
  Baby,
  Dumbbell,
} as const;

export function Specialties() {
  return (
    <SectionWrapper id="specialites" variant="muted">
      <SectionHeading
        title="Spécialités"
        subtitle="Des soins adaptés à chaque patient"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SPECIALTIES.map((specialty) => {
          const Icon = iconMap[specialty.icon];
          return (
            <Card
              key={specialty.id}
              className="transition-shadow hover:shadow-lg"
            >
              <CardHeader className="pb-3">
                <Icon className="mb-2 h-8 w-8 text-primary" />
                <CardTitle className="text-lg">{specialty.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {specialty.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
