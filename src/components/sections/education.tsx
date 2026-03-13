import { cn } from "@/lib/utils";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { EDUCATION } from "@/lib/constants";

export function Education() {
  return (
    <SectionWrapper id="formations" variant="muted">
      <SectionHeading
        title="Formations & Diplômes"
        subtitle="Un engagement continu dans la formation"
      />

      <div className="mx-auto max-w-2xl">
        <div className="relative border-l-2 border-primary/30 pl-8">
          {EDUCATION.map((item, index) => (
            <div
              key={`${item.year}-${item.title}`}
              className={cn("relative pb-10", index === EDUCATION.length - 1 && "pb-0")}
            >
              {/* Year circle */}
              <div className="absolute -left-[calc(1rem+5px)] flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-background">
                <span className="text-xs font-bold text-primary">
                  {item.year}
                </span>
              </div>

              {/* Content */}
              <div
                className={cn(
                  "rounded-lg bg-card p-4 shadow-sm",
                  "highlight" in item && item.highlight &&
                    "border-2 border-primary/30 bg-primary/5"
                )}
              >
                <h3 className="font-serif text-base font-bold md:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
