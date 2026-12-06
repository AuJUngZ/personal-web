import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { ArrowUpRight, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function ClientReviews({ data }) {
  const { hash } = useLocation();
  const sectionRef = useRef(null);

  useEffect(() => {
    if (hash === "#reviews") {
      sectionRef.current?.scrollIntoView();
    }
  }, [hash]);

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
              <Star className="size-4 fill-current text-primary" aria-hidden="true" />
              {data.rating}<span className="sr-only"> out of 5</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-primary">
              View all on Fastwork
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map(({ author, date, summary }) => (
            <li className="min-w-0" key={`${author}-${date}`}>
              <Card className="h-full rounded-2xl bg-card py-0 shadow-none">
                <CardContent className="flex h-full flex-col gap-4 p-5">
                  <p className="flex-1 text-sm leading-7 text-foreground" lang="th">
                    {summary}
                  </p>
                  <p className="border-t border-border pt-3 text-sm font-semibold text-muted-foreground">
                    {author}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
