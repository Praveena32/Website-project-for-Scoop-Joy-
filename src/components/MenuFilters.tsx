"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { Flavor } from "@/lib/data";
import { FlavorCard } from "./FlavorCard";

type Props = {
  flavors: Flavor[];
};

const FILTERS = ["All", "Popular", "New", "Seasonal", "Classic"] as const;

export function MenuFilters({ flavors }: Props) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = flavors.filter((flavor) => {
    const matchesFilter =
      activeFilter === "All" || flavor.tag === activeFilter;
    const matchesSearch =
      flavor.name.toLowerCase().includes(search.toLowerCase()) ||
      flavor.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search flavors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-[hsl(var(--berry))]/30 transition"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? "bg-gradient-to-r from-[hsl(var(--berry))] to-[hsl(var(--raspberry))] text-white shadow-md shadow-pink-500/25 scale-105"
                    : "bg-white border border-black/10 text-gray-700 hover:bg-pink-50/50 hover:border-pink-200"
                }`}
              >
                <span>
                  {filter === "All" && "🌈"}
                  {filter === "Popular" && "⭐"}
                  {filter === "New" && "✨"}
                  {filter === "Seasonal" && "🍁"}
                  {filter === "Classic" && "🍦"}
                </span>
                <span>{filter}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-6">
        Showing {filtered.length} flavor{filtered.length !== 1 ? "s" : ""}
      </p>

      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((flavor, i) => (
            <FlavorCard key={flavor.id} flavor={flavor} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl font-medium text-gray-500">No flavors found</p>
          <p className="mt-2 text-gray-400">Try a different search or filter</p>
        </div>
      )}
    </div>
  );
}
