import { Button } from "@/components/ui/button";
import { PRACTITIONER } from "@/lib/constants";

export function DoctolibCTA() {
  return (
    <section className="bg-primary py-16 text-primary-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-4 text-center md:px-8">
        <h2 className="font-serif text-3xl font-bold md:text-4xl">
          Prenez rendez-vous
        </h2>
        <p className="mx-auto mt-4 max-w-md text-primary-foreground/80">
          Consultez facilement en ligne via Doctolib. Choisissez le créneau qui
          vous convient et réservez en quelques clics.
        </p>
        <Button
          asChild
          size="lg"
          variant="secondary"
          className="mt-8"
        >
          <a
            href={PRACTITIONER.doctolibUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Prendre rendez-vous sur Doctolib
          </a>
        </Button>
      </div>
    </section>
  );
}
