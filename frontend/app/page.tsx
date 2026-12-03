"use client";

import { DistributionCard } from "@/components/layout/distribution-card";

export default function Home() {
  return (
    <main className="w-full p-5">
      <div className="grid gap-5 sm:grid-cols-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <DistributionCard key={index} />
        ))}
      </div>
    </main>
  );
}
