import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { ArrowUpRight, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const carouselOptions = {
  align: "start",
  slidesToScroll: "auto",
  breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
};
const stars = [0, 1, 2, 3, 4];
const reviewDate = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

function ReviewCard({ review, avatarUrl }) {
  const { author, date, rating, summary } = review;
  const initials = author.split(/\s+/).slice(0, 2).map((word) => word[0]).join("");

  return (
    <Card className="h-full rounded-2xl bg-card py-0 shadow-none">
      <CardContent className="p-5 sm:p-6">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="size-11 border border-border" aria-hidden="true">
            {avatarUrl && <AvatarImage src={avatarUrl} alt="" referrerPolicy="no-referrer" className="object-cover" />}
            <AvatarFallback className="bg-primary/10 text-sm font-semibold uppercase text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="wrap-break-word text-sm font-semibold text-foreground">{author}</p>
            <time dateTime={date} className="mt-0.5 block text-xs text-muted-foreground">
              {reviewDate.format(new Date(date))}
            </time>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="flex gap-1 text-amber-600 dark:text-amber-400" aria-hidden="true">
            {stars.map((index) => {
              const fill = Math.max(0, Math.min(rating - index, 1)) * 100;

              return (
                <span className="relative size-4" key={index}>
                  <Star className="size-full" />
                  <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill}%` }}>
                    <Star className="size-4 fill-current" />
                  </span>
                </span>
              );
            })}
          </span>
          <span>{rating.toFixed(1)}<span className="sr-only"> out of 5 stars</span></span>
        </div>

        <p className="mt-3 text-sm leading-7 text-foreground" lang="th">{summary}</p>
      </CardContent>
    </Card>
  );
}

export default function ClientReviews({ data }) {
  const { hash } = useLocation();
  const sectionRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [carousel, setCarousel] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, count: 1 });
  const reviews = [...data.items].sort((a, b) => b.date.localeCompare(a.date));

  useEffect(() => {
    if (hash === "#reviews") {
      sectionRef.current?.scrollIntoView();
    }
  }, [hash]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: "500px" });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!carousel) return;

    const updatePagination = () => {
      setPagination({
        page: carousel.selectedScrollSnap() + 1,
        count: carousel.scrollSnapList().length,
      });
    };

    updatePagination();
    carousel.on("select", updatePagination).on("reInit", updatePagination);

    return () => {
      carousel.off("select", updatePagination).off("reInit", updatePagination);
    };
  }, [carousel]);

  return (
    <section ref={sectionRef} className="py-12 md:py-20" id="reviews" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="reviews-title"
              className="text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-4xl"
            >
              {data.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              {data.description}
            </p>
          </div>
          <a
            className="inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-accent"
            href={data.profileUrl}
          >
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <Star className="size-4 fill-current text-amber-600 dark:text-amber-400" aria-hidden="true" />
              {data.rating}<span className="sr-only"> out of 5 on Fastwork</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-primary">
              View all on Fastwork
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>

        <Carousel aria-label="Fastwork reviews" enabled={isNearViewport} opts={carouselOptions} setApi={setCarousel}>
          <CarouselContent viewportClassName="touch-pan-y">
            {reviews.map((review) => (
              <CarouselItem
                key={`${review.author}-${review.date}`}
                className="sm:basis-1/2 lg:basis-1/3"
              >
                <ReviewCard review={review} avatarUrl={isNearViewport ? data.avatars[review.author] : undefined} />
              </CarouselItem>
            ))}
          </CarouselContent>

          {pagination.count > 1 && (
            <div className="mt-5 flex items-center justify-end gap-3">
              <CarouselPrevious className="static size-11 translate-y-0" aria-label="Previous reviews" />
              <p className="min-w-10 text-center text-sm tabular-nums text-muted-foreground" aria-live="polite">
                <span className="sr-only">Page </span>
                {pagination.page}
                <span aria-hidden="true"> / </span>
                <span className="sr-only"> of </span>
                {pagination.count}
              </p>
              <CarouselNext className="static size-11 translate-y-0" aria-label="Next reviews" />
            </div>
          )}
        </Carousel>
      </div>
    </section>
  );
}
