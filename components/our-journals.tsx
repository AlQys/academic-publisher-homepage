"use client";

import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

const journals = [
  {
    title: "Journal of Science and Technology",
    eissn: "1234-5678",
    year: "2018",
    sinta: "2",
    coverColor: "bg-primary",
    coverTitle: "JOURNAL OF\nSCIENCE AND\nTECHNOLOGY",
  },
  {
    title: "International Journal of Education",
    eissn: "2345-6789",
    year: "2019",
    sinta: "3",
    coverColor: "bg-purple-600",
    coverTitle: "INTERNATIONAL\nJOURNAL OF\nEDUCATION",
  },
  {
    title: "Journal of Social and Humanities",
    eissn: "3456-7890",
    year: "2020",
    sinta: "4",
    coverColor: "bg-teal-600",
    coverTitle: "JOURNAL OF\nSOCIAL AND\nHUMANITIES",
  },
  {
    title: "Journal of Health and Medicine",
    eissn: "4567-8901",
    year: "2021",
    sinta: "4",
    coverColor: "bg-amber-600",
    coverTitle: "JOURNAL OF\nHEALTH AND\nMEDICINE",
  },
  {
    title: "Journal of Business and Management",
    eissn: "5678-9012",
    year: "2021",
    sinta: "3",
    coverColor: "bg-slate-700",
    coverTitle: "JOURNAL OF\nBUSINESS AND\nMANAGEMENT",
  },
  {
    title: "Journal of Engineering",
    eissn: "6789-0123",
    year: "2022",
    sinta: "2",
    coverColor: "bg-blue-800",
    coverTitle: "JOURNAL OF\nENGINEERING",
  },
];

function getSintaColor(sinta: string) {
  switch (sinta) {
    case "2":
      return "bg-primary/10 text-primary";
    case "3":
      return "bg-purple-100 text-purple-600";
    case "4":
      return "bg-teal-100 text-teal-600";
    default:
      return "bg-muted text-muted-foreground";
  }
}

export function OurJournals() {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground">Our Journals</h2>
          <Link
            href="#"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View All Journals
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Journals Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journals.map((journal) => (
            <div
              key={journal.title}
              className="group flex gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-md cursor-pointer"
            >
              {/* Book Cover */}
              <div
                className={`relative flex-shrink-0 w-24 h-32 ${journal.coverColor} rounded-lg flex flex-col justify-between p-3 text-white shadow-md`}
              >
                <p className="text-[8px] font-semibold leading-tight whitespace-pre-line">
                  {journal.coverTitle}
                </p>
                <div className="flex items-center gap-1">
                  <BookOpen className="h-3 w-3" />
                </div>
              </div>

              {/* Journal Info */}
              <div className="flex flex-col justify-between py-1 flex-1 min-w-0">
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {journal.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    eISSN: {journal.eissn}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Published since {journal.year}
                  </p>
                </div>
                <div className="mt-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${getSintaColor(
                      journal.sinta
                    )}`}
                  >
                    SINTA {journal.sinta}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
