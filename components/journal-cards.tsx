import { ArrowUpRight, BookOpen, TrendingUp, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const journals = [
  {
    title: "Journal of Applied Sciences",
    category: "Physical Sciences",
    impactFactor: "8.42",
    articles: "2,847",
    description: "Interdisciplinary research bridging theoretical and applied sciences.",
    trending: true,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Global Health Review",
    category: "Life Sciences",
    impactFactor: "12.7",
    articles: "1,923",
    description: "Leading research on public health policy and epidemiology worldwide.",
    trending: true,
    color: "bg-accent/10 text-accent",
  },
  {
    title: "Digital Humanities Quarterly",
    category: "Humanities",
    impactFactor: "5.31",
    articles: "984",
    description: "Exploring the intersection of technology and humanistic inquiry.",
    trending: false,
    color: "bg-chart-5/10 text-chart-5",
  },
  {
    title: "Behavioral Economics",
    category: "Social Sciences",
    impactFactor: "9.85",
    articles: "1,456",
    description: "Understanding decision-making through economic and psychological lenses.",
    trending: true,
    color: "bg-chart-2/10 text-chart-2",
  },
  {
    title: "Quantum Information Review",
    category: "Physical Sciences",
    impactFactor: "14.2",
    articles: "756",
    description: "Cutting-edge research in quantum computing and information theory.",
    trending: true,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Environmental Policy Studies",
    category: "Social Sciences",
    impactFactor: "7.63",
    articles: "1,234",
    description: "Evidence-based research informing environmental governance.",
    trending: false,
    color: "bg-accent/10 text-accent",
  },
];

export function JournalCards() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Featured Journals
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our collection of high-impact, peer-reviewed academic journals
          </p>
        </div>

        {/* Journals Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {journals.map((journal) => (
            <Card
              key={journal.title}
              className="group cursor-pointer border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <CardContent className="p-6">
                {/* Category & Trending */}
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className={journal.color}>
                    {journal.category}
                  </Badge>
                  {journal.trending && (
                    <div className="flex items-center gap-1 text-xs font-medium text-primary">
                      <TrendingUp className="h-3 w-3" />
                      Trending
                    </div>
                  )}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {journal.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {journal.description}
                </p>

                {/* Stats */}
                <div className="mt-6 flex items-center gap-6 border-t border-border pt-4">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{journal.impactFactor}</p>
                      <p className="text-xs text-muted-foreground">Impact Factor</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-accent" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{journal.articles}</p>
                      <p className="text-xs text-muted-foreground">Articles</p>
                    </div>
                  </div>
                </div>

                {/* Link */}
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Explore Journal
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all 150+ journals
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
