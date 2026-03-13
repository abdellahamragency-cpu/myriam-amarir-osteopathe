import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { PRACTITIONER } from "@/lib/constants";

export function Schedule() {
  return (
    <SectionWrapper id="horaires">
      <SectionHeading title="Horaires" />

      <div className="mx-auto max-w-md text-center">
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-8">
            <CalendarDays className="h-12 w-12 text-primary" />
            <p className="text-lg font-medium">
              Consultations sur rendez-vous uniquement
            </p>
            <p className="text-sm text-muted-foreground">
              Du lundi au samedi, prenez rendez-vous en ligne via Doctolib pour
              choisir le créneau qui vous convient.
            </p>
            <Button asChild className="mt-2">
              <a
                href={PRACTITIONER.doctolibUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir les disponibilités
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
}
