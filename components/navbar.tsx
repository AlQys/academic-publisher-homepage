"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Search, Globe, BookOpen, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Beranda", href: "#", active: true },
  {
    label: "Tentang Kami",
    href: "#",
    dropdown: ["Profil", "Visi & Misi", "Tim Editorial", "Mitra"],
  },
  {
    label: "Jurnal",
    href: "#journals",
    dropdown: ["Sains & Teknologi", "Pendidikan", "Sosial & Humaniora", "Kesehatan", "Bisnis & Manajemen"],
  },
  {
    label: "Penulis",
    href: "#",
    dropdown: ["Panduan Penulis", "Template Artikel", "Proses Submission"],
  },
  {
    label: "Reviewer",
    href: "#",
    dropdown: ["Panduan Reviewer", "Daftar Reviewer", "Proses Review"],
  },
  { label: "Berita", href: "#" },
  { label: "Kontak", href: "#" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full bg-card shadow-sm">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-primary">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div className="hidden sm:block">
            <span className="block text-lg font-bold tracking-tight text-foreground">
              PUBLISHER JURNAL ILMIAH
            </span>
            <span className="block text-xs text-muted-foreground">
              Mendukung Publikasi Berkualitas
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
                  link.active
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.label}
                {link.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>
              {link.dropdown && activeDropdown === link.label && (
                <div className="absolute left-0 top-full w-48 rounded-lg border border-border bg-card p-2 shadow-lg">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item}
                      href="#"
                      className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
            <Search className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Globe className="h-4 w-4" />
            <span>ID</span>
            <ChevronDown className="h-3 w-3" />
          </div>
          <Button size="sm" className="gap-2">
            <Send className="h-4 w-4" />
            Submit Artikel
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  link.active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4">
              <Button size="sm" className="w-full justify-center gap-2">
                <Send className="h-4 w-4" />
                Submit Artikel
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
