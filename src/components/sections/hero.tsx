import { Button } from "@/components/ui/button";
import { PRACTITIONER } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center gap-12 px-4 py-20 md:flex-row md:px-8">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
            {PRACTITIONER.title}
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {PRACTITIONER.name}
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Votre ostéopathe à Creil et à domicile (secteur 95/92). Une
            approche douce et personnalisée pour soulager vos douleurs et
            retrouver votre équilibre.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button asChild size="lg">
              <a
                href={PRACTITIONER.doctolibUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Prendre rendez-vous
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#a-propos">En savoir plus</a>
            </Button>
          </div>
        </div>

        {/* Photo placeholder */}
        <div className="flex flex-1 items-center justify-center">
          <div className="flex h-72 w-72 items-center justify-center rounded-full bg-muted shadow-lg md:h-96 md:w-96">
            <span className="font-serif text-6xl font-bold text-primary/40 md:text-7xl">
              MA
            </span>
          </div>
        </div>
      </div>

      {/* Decorative background circle */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/5" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-accent/5" />
    </section>
  );
}
