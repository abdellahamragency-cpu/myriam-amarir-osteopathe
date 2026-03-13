import { MapPin, Home, Instagram, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { ADDRESS, SECONDARY_LOCATION, PRACTITIONER } from "@/lib/constants";

export function Contact() {
  return (
    <SectionWrapper id="contact" variant="muted">
      <SectionHeading
        title="Contact & Localisation"
        subtitle="Retrouvez-moi en cabinet"
      />

      <div className="grid gap-8 md:grid-cols-2">
        {/* Address cards */}
        <div className="space-y-6">
          {/* Main address */}
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-5 w-5 text-primary" />
                Cabinet principal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-medium">{ADDRESS.name}</p>
              <p className="text-muted-foreground">{ADDRESS.street}</p>
              <p className="text-muted-foreground">{ADDRESS.city}</p>
              <p className="text-sm text-muted-foreground">{ADDRESS.note}</p>
            </CardContent>
          </Card>

          {/* Secondary location */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Home className="h-5 w-5 text-primary" />
                {SECONDARY_LOCATION.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {SECONDARY_LOCATION.city}
              </p>
            </CardContent>
          </Card>

          {/* Phone & Instagram */}
          <div className="flex flex-col gap-3">
            <a
              href={PRACTITIONER.phoneHref}
              className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
            >
              <Phone className="h-5 w-5" />
              {PRACTITIONER.phone}
            </a>
            <a
              href={PRACTITIONER.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
            >
              <Instagram className="h-5 w-5" />
              {PRACTITIONER.instagram}
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="overflow-hidden rounded-xl border border-border shadow-sm">
          <iframe
            title="Localisation du cabinet"
            src="https://www.openstreetmap.org/export/embed.html?bbox=2.4782,49.2674,2.4862,49.2714&layer=mapnik&marker=49.2694,2.4822"
            className="h-80 w-full md:h-full"
            style={{ minHeight: 320 }}
            loading="lazy"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
