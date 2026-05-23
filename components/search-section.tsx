"use client";

import { Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const categories = [
  "Semua Bidang",
  "Sains & Teknologi",
  "Pendidikan",
  "Sosial & Humaniora",
  "Kesehatan & Kedokteran",
  "Bisnis & Manajemen",
];

export function SearchSection() {
  const [selectedCategory, setSelectedCategory] = useState("Semua Bidang");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <section className="relative -mt-8 z-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Temukan Jurnal</h3>
              <p className="text-sm text-muted-foreground">Cari jurnal berdasarkan bidang atau kata kunci</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Search Input */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Cari judul jurnal atau kata kunci..."
                className="h-12 w-full rounded-lg border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            
            {/* Category Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex h-12 w-full items-center justify-between gap-2 rounded-lg border border-border bg-background px-4 text-sm text-foreground sm:w-48"
              >
                <span className="truncate">{selectedCategory}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
              </button>
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 z-10 mt-1 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setIsDropdownOpen(false);
                      }}
                      className={`block w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                        selectedCategory === category
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-secondary"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Search Button */}
            <Button size="lg" className="h-12 px-8">
              Cari
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
