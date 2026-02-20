"use client";

import { useState } from "react";

const filterGroups = [
  {
    title: "Category",
    options: ["Eat", "Move", "Mind", "Sleep"],
  },
  {
    title: "Benefits",
    options: [
      "Gut Health",
      "Immunity",
      "Energy",
      "Recovery",
      "Focus",
      "Longevity",
      "Sleep",
    ],
  },
  {
    title: "Product Type",
    options: [
      "Supplements",
      "Proteins",
      "Greens",
      "Electrolytes",
      "Mushrooms",
      "Tech & Equipment",
    ],
  },
  {
    title: "Brand",
    options: [
      "Pique",
      "LMNT",
      "Nuzest",
      "Kion",
      "Seed",
      "Rheal",
      "Organifi",
      "Pure Encapsulations",
      "HigherDOSE",
    ],
  },
];

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterSidebar({ isOpen, onClose }: FilterSidebarProps) {
  const [expanded, setExpanded] = useState<string[]>(["Category"]);

  const toggleGroup = (title: string) => {
    setExpanded((prev) =>
      prev.includes(title)
        ? prev.filter((t) => t !== title)
        : [...prev, title]
    );
  };

  if (!isOpen) return null;

  return (
    <aside className="w-64 shrink-0 pr-8 hidden md:block">
      <div className="sticky top-36 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Filters</h3>
          <button
            onClick={onClose}
            className="text-xs text-text-secondary hover:text-text-primary"
          >
            Clear All
          </button>
        </div>

        {filterGroups.map((group) => (
          <div key={group.title} className="border-t border-border pt-4">
            <button
              onClick={() => toggleGroup(group.title)}
              className="flex items-center justify-between w-full text-sm font-medium mb-3"
            >
              {group.title}
              <svg
                className={`w-4 h-4 transition-transform ${
                  expanded.includes(group.title) ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {expanded.includes(group.title) && (
              <div className="space-y-2">
                {group.options.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2.5 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-border text-bg-dark focus:ring-0 focus:ring-offset-0"
                    />
                    <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
