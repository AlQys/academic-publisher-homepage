import Link from "next/link";
import { BookOpen, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  journals: {
    title: "Jurnal",
    links: [
      { label: "Sains & Teknologi", href: "#" },
      { label: "Pendidikan", href: "#" },
      { label: "Sosial & Humaniora", href: "#" },
      { label: "Kesehatan", href: "#" },
      { label: "Bisnis & Manajemen", href: "#" },
    ],
  },
  authors: {
    title: "Untuk Penulis",
    links: [
      { label: "Panduan Penulis", href: "#" },
      { label: "Template Artikel", href: "#" },
      { label: "Proses Submission", href: "#" },
      { label: "Biaya Publikasi", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  about: {
    title: "Tentang Kami",
    links: [
      { label: "Profil", href: "#" },
      { label: "Tim Editorial", href: "#" },
      { label: "Mitra", href: "#" },
      { label: "Karir", href: "#" },
      { label: "Kontak", href: "#" },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-primary">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <span className="block text-lg font-bold tracking-tight text-foreground">
                  PUBLISHER JURNAL ILMIAH
                </span>
                <span className="block text-xs text-muted-foreground">
                  Mendukung Publikasi Berkualitas
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Kami berkomitmen untuk menyebarluaskan pengetahuan melalui jurnal ilmiah bereputasi dan proses editorial yang profesional.
            </p>
            
            {/* Contact Info */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@publisherjurnal.id</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+62 21 1234 5678</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Jl. Akademik No. 123, Jakarta, Indonesia</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Publisher Jurnal Ilmiah. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
