import { Badge } from "@/components/ui/badge";
import { Instagram, Globe, CreditCard, Phone } from "lucide-react";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { PRACTITIONER } from "@/lib/constants";

export function About() {
  return (
    <SectionWrapper id="a-propos">
      <SectionHeading
        title="À propos"
        subtitle="Une approche globale et bienveillante"
      />

      <div className="grid gap-12 md:grid-cols-2">
        {/* Photo placeholder */}
        <div className="flex items-center justify-center">
          <div className="flex h-80 w-full max-w-sm items-center justify-center rounded-2xl bg-muted shadow-md">
            <span className="font-serif text-5xl font-bold text-primary/30">
              Photo
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Diplômée des Écoles Européennes d&apos;Ostéopathie Holistéa,
            j&apos;exerce en cabinet libéral depuis 2020. Mon approche
            holistique me permet de prendre en charge chaque patient dans sa
            globalité, en tenant compte de son histoire et de son mode de vie.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Formée en pédiatrie, périnatalité, drainage lymphatique et
            fertilité, j&apos;accompagne les nourrissons, les enfants, les
            femmes enceintes, les sportifs et les adultes de tout âge.
          </p>

          {/* Badges */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Langues :</span>
              {PRACTITIONER.languages.map((lang) => (
                <Badge key={lang} variant="secondary">
                  {lang}
                </Badge>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Paiement :</span>
              {PRACTITIONER.payment.map((method) => (
                <Badge key={method} variant="secondary">
                  {method}
                </Badge>
              ))}
            </div>

            <div>
              <a
                href={PRACTITIONER.phoneHref}
                className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
              >
                <Phone className="h-4 w-4" />
                {PRACTITIONER.phone}
              </a>
            </div>

            <div>
              <a
                href={PRACTITIONER.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
              >
                <Instagram className="h-4 w-4" />
                {PRACTITIONER.instagram}
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
