import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { PRICING, PRACTITIONER } from "@/lib/constants";

export function Pricing() {
  return (
    <SectionWrapper id="tarifs">
      <SectionHeading
        title="Tarifs"
        subtitle="Des tarifs clairs et transparents"
      />

      <div className="mx-auto max-w-lg">
        <Card>
          <CardHeader>
            <CardTitle className="text-center text-xl">
              Consultations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-0">
            {PRICING.map((item, index) => (
              <div key={item.label}>
                <div className="flex items-center justify-between py-4">
                  <span className="text-sm md:text-base">{item.label}</span>
                  <span className="font-serif text-lg font-bold text-primary">
                    {item.price}
                  </span>
                </div>
                {index < PRICING.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="mt-6 space-y-2 text-center text-sm text-muted-foreground">
          <p>
            Moyens de paiement acceptés :{" "}
            {PRACTITIONER.payment.join(", ").toLowerCase()}
          </p>
          <p>
            De nombreuses mutuelles prennent en charge les consultations
            d&apos;ostéopathie. Renseignez-vous auprès de votre complémentaire
            santé.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
