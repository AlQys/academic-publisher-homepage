import Image from "next/image";
import { BookOpen, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-background to-secondary">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="mb-6 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              PUBLISHER JURNAL ILMIAH
            </div>

            {/* Headline */}
            <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Mendukung Publikasi Ilmiah Berkualitas dan Berdampak
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Kami berkomitmen untuk menyebarluaskan pengetahuan melalui jurnal ilmiah bereputasi dan proses editorial yang profesional.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row">
              <Button size="lg" className="gap-2">
                <BookOpen className="h-5 w-5" />
                Jelajahi Jurnal
              </Button>
              <Button variant="outline" size="lg" className="gap-2 bg-card">
                <FileText className="h-5 w-5" />
                Panduan Penulis
              </Button>
            </div>
          </div>

          {/* Right Content - Journal Books Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Stacked Books Illustration */}
              <div className="relative h-[300px] w-[400px] sm:h-[350px] sm:w-[450px]">
                {/* Background Book */}
                <div className="absolute right-0 top-8 h-[280px] w-[200px] rotate-6 rounded-lg bg-primary shadow-2xl">
                  <div className="flex h-full flex-col justify-between p-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/80">Journal of</p>
                      <p className="text-lg font-bold text-primary-foreground">SCIENCE AND</p>
                      <p className="text-lg font-bold text-primary-foreground">TECHNOLOGY</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded bg-primary-foreground/20" />
                      <span className="text-xs text-primary-foreground/70">e-ISSN</span>
                    </div>
                  </div>
                </div>
                {/* Middle Book */}
                <div className="absolute right-16 top-4 h-[280px] w-[200px] rotate-3 rounded-lg bg-accent shadow-2xl">
                  <div className="flex h-full flex-col justify-between p-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground/80">International</p>
                      <p className="text-lg font-bold text-accent-foreground">JOURNAL OF</p>
                      <p className="text-lg font-bold text-accent-foreground">EDUCATION</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded bg-accent-foreground/20" />
                      <span className="text-xs text-accent-foreground/70">e-ISSN</span>
                    </div>
                  </div>
                </div>
                {/* Front Book */}
                <div className="absolute right-32 top-0 h-[280px] w-[200px] rounded-lg bg-primary shadow-2xl">
                  <div className="flex h-full flex-col justify-between p-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/80">Journal of</p>
                      <p className="text-lg font-bold text-primary-foreground">SCIENCE <span className="text-sm font-normal">AND</span></p>
                      <p className="text-lg font-bold text-primary-foreground">TECHNOLOGY</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded bg-primary-foreground/20" />
                      <span className="text-xs text-primary-foreground/70">e-ISSN</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
