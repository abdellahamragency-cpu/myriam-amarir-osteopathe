import { Instagram, Phone } from "lucide-react";
import { PRACTITIONER, NAV_LINKS, ADDRESS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3 md:px-8">
        {/* Identity */}
        <div>
          <p className="font-serif text-lg font-bold">{PRACTITIONER.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {PRACTITIONER.title}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Une approche douce et personnalisée pour votre bien-être.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <p className="font-medium">Navigation</p>
          <nav className="mt-3 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <p className="font-medium">Contact</p>
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>{ADDRESS.street}</p>
            <p>{ADDRESS.city}</p>
            <div>
              <a
                href={PRACTITIONER.phoneHref}
                className="inline-flex items-center gap-1 text-primary transition-colors hover:text-primary/80"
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
                className="inline-flex items-center gap-1 text-primary transition-colors hover:text-primary/80"
              >
                <Instagram className="h-4 w-4" />
                {PRACTITIONER.instagram}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-border px-4 pt-6 md:px-8">
        <p className="text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {PRACTITIONER.name} &mdash;{" "}
          {PRACTITIONER.title}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
