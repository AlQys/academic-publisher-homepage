import { BookOpen, FileText, Users, Globe, Award } from "lucide-react";

const stats = [
  {
    icon: BookOpen,
    value: "15+",
    label: "Jurnal Terbit",
  },
  {
    icon: FileText,
    value: "2.500+",
    label: "Artikel Publikasi",
  },
  {
    icon: Users,
    value: "1.800+",
    label: "Penulis",
  },
  {
    icon: Globe,
    value: "40+",
    label: "Negara",
  },
  {
    icon: Award,
    value: "Terindeks",
    label: "SINTA, DOAJ, Garuda, Google Scholar",
    isText: true,
  },
];

export function PublicationStats() {
  return (
    <section className="bg-primary py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8 lg:justify-between">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3"
              >
                <Icon className="h-6 w-6 text-primary-foreground/80" />
                <div>
                  <p className={`font-bold text-primary-foreground ${stat.isText ? 'text-lg' : 'text-2xl'}`}>
                    {stat.value}
                  </p>
                  <p className="text-sm text-primary-foreground/80">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
