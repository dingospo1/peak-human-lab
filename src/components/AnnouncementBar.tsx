"use client";

import { useState, useEffect } from "react";

const messages = [
  "Free UK delivery for orders over £50",
  "365 Day Returns",
  "Buy 3, get 1 free",
];

export default function AnnouncementBar() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % messages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-bg-dark text-text-light text-center py-2.5 px-4 text-xs tracking-wide">
      <p className="transition-opacity duration-500">{messages[current]}</p>
    </div>
  );
}
