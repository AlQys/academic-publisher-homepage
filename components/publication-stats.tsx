import { Users, FileText, Globe, Download, BookOpen, Award } from "lucide-react";

const stats = [
  {
    label: "Published Articles",
    value: "125,000+",
    icon: FileText,
    description: "Peer-reviewed research papers",
  },
  {
    label: "Active Journals",
    value: "150+",
    icon: BookOpen,
    description: "Across all disciplines",
  },
  {
    label: "Global Authors",
    value: "85,000+",
    icon: Users,
    description: "From 190+ countries",
  },
  {
    label: "Annual Downloads",
    value: "45M+",
    icon: Download,
    description: "Full-text article access",
  },
  {
    label: "Countries Reached",
    value: "195",
    icon: Globe,
    description: "Worldwide readership",
  },
  {
    label: "Avg. Impact Factor",
    value: "8.7",
    icon: Award,
    description: "Across our portfolio",
  },
];

export function PublicationStats() {
  return (
    <section className="bg-primary py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Trusted by Researchers Worldwide
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Our impact in numbers — advancing knowledge across the globe
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-all hover:bg-primary-foreground/10"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-primary-foreground">{stat.value}</p>
                    <p className="mt-1 font-medium text-primary-foreground">{stat.label}</p>
                    <p className="mt-1 text-sm text-primary-foreground/70">{stat.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
