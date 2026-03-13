"use client";

import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { GOOGLE_REVIEWS } from "@/lib/constants";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-yellow-400 text-yellow-400"
        />
      ))}
    </div>
  );
}

type Review = (typeof GOOGLE_REVIEWS.rows)[number][number];

function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="w-[280px] shrink-0 md:w-[320px]">
      <CardContent className="flex h-full flex-col gap-1.5 px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">{review.author}</span>
          <span className="text-[11px] text-muted-foreground">{review.date}</span>
        </div>
        <Stars count={review.rating} />
        <p className="text-xs leading-snug text-muted-foreground">
          &ldquo;{review.text}&rdquo;
        </p>
      </CardContent>
    </Card>
  );
}

function MarqueeRow({
  reviews,
  reverse = false,
}: {
  reviews: readonly Review[];
  reverse?: boolean;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max gap-5 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {reviews.map((review, i) => (
          <ReviewCard key={`a-${i}`} review={review} />
        ))}
        {reviews.map((review, i) => (
          <ReviewCard key={`b-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}

export function Reviews() {
  const [row1, row2] = GOOGLE_REVIEWS.rows;

  return (
    <SectionWrapper id="avis">
      <SectionHeading
        title="Avis patients"
        subtitle="Ce que disent nos patients"
      />

      {/* Rating summary */}
      <div className="mb-10 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3">
          <span className="font-serif text-5xl font-bold text-primary">
            {GOOGLE_REVIEWS.rating}
          </span>
          <div className="flex flex-col">
            <Stars count={GOOGLE_REVIEWS.rating} />
            <span className="mt-1 text-sm text-muted-foreground">
              {GOOGLE_REVIEWS.totalReviews} avis Google
            </span>
          </div>
        </div>
      </div>

      {/* 3 rows marquee */}
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />

        <div className="space-y-3">
          <MarqueeRow reviews={row1} />
          <MarqueeRow reviews={row2} reverse />
        </div>
      </div>
    </SectionWrapper>
  );
}
