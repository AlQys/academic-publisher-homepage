import { ArrowRight, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const journals = [
  {
    title: "Journal of Science and Technology",
    eissn: "1234-5678",
    since: "Terbit sejak 2018",
    sinta: "SINTA 2",
    sintaColor: "bg-green-500",
    coverColor: "bg-purple-600",
    coverTitle: ["JOURNAL OF", "SCIENCE", "AND TECHNOLOGY"],
  },
  {
    title: "International Journal of Education",
    eissn: "2345-6789",
    since: "Terbit sejak 2019",
    sinta: "SINTA 3",
    sintaColor: "bg-orange-500",
    coverColor: "bg-orange-500",
    coverTitle: ["INTERNATIONAL", "JOURNAL OF", "EDUCATION"],
  },
  {
    title: "Journal of Social and Humanities",
    eissn: "3456-7890",
    since: "Terbit sejak 2020",
    sinta: "SINTA 4",
    sintaColor: "bg-blue-500",
    coverColor: "bg-teal-600",
    coverTitle: ["JOURNAL OF", "SOCIAL AND", "HUMANITIES"],
  },
  {
    title: "Journal of Health and Medicine",
    eissn: "4567-8901",
    since: "Terbit sejak 2021",
    sinta: "SINTA 4",
    sintaColor: "bg-blue-500",
    coverColor: "bg-amber-500",
    coverTitle: ["JOURNAL OF", "HEALTH AND", "MEDICINE"],
  },
  {
    title: "Journal of Business and Management",
    eissn: "5678-9012",
    since: "Terbit sejak 2021",
    sinta: "SINTA 3",
    sintaColor: "bg-orange-500",
    coverColor: "bg-slate-700",
    coverTitle: ["JOURNAL OF", "BUSINESS AND", "MANAGEMENT"],
  },
];

export function JournalCards() {
  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Jurnal Kami
          </h2>
          <Link 
            href="#"
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Lihat Semua Jurnal
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Journals Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {journals.map((journal) => (
            <Card
              key={journal.title}
              className="group cursor-pointer border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {/* Book Cover */}
                  <div className={`${journal.coverColor} h-28 w-20 shrink-0 rounded-md shadow-md flex flex-col justify-between p-2`}>
                    <div>
                      {journal.coverTitle.map((line, i) => (
                        <p key={i} className="text-[8px] font-bold text-white leading-tight">
                          {line}
                        </p>
                      ))}
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-3 w-3 text-white/70" />
                    </div>
                  </div>
                  
                  {/* Info */}
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                        {journal.title}
                      </h3>
                      <p className="mt-2 text-xs text-muted-foreground">
                        eISSN: {journal.eissn}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {journal.since}
                      </p>
                    </div>
                    <Badge className={`${journal.sintaColor} text-white text-[10px] w-fit mt-2`}>
                      {journal.sinta}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
