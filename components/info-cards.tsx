import { FileText, Users, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";

const infoCards = [
  {
    icon: FileText,
    iconBg: "bg-blue-100",
    iconColor: "text-primary",
    title: "Untuk Penulis",
    description: "Informasi lengkap mulai dari persiapan naskah, proses submission, hingga publikasi.",
    link: "#",
  },
  {
    icon: Users,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    title: "Untuk Reviewer",
    description: "Bergabunglah sebagai reviewer dan berkontribusi dalam peningkatan kualitas publikasi ilmiah.",
    link: "#",
  },
  {
    icon: Shield,
    iconBg: "bg-red-100",
    iconColor: "text-red-500",
    title: "Etika Publikasi",
    description: "Kami menjunjung tinggi integritas dan etika dalam setiap proses publikasi.",
    link: "#",
  },
];

export function InfoCards() {
  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {infoCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-6"
              >
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${card.iconBg}`}>
                  <Icon className={`h-6 w-6 ${card.iconColor}`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                  <Link
                    href={card.link}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    Selengkapnya
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
