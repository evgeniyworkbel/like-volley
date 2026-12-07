"use client";

import { NavTabItemModel, NavTabs } from "@/shared/ui";
import { useSearchParams } from "next/navigation";
import { categories } from "../model/config";

export function TournamentsNavigation() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");

  const items: Array<NavTabItemModel> = [
    {
      id: categories.tournamentTable,
      label: "Турнирная таблица",
      href: { pathname: "/tournaments", query: { category: categories.tournamentTable } },
      isActive: !activeCategory || activeCategory === categories.tournamentTable,
    },
  ];

  return (
    <section className="flex justify-center border-b border-b-[oklch(0.9197_0.004_286.32)] xl:w-full">
      <NavTabs items={items} />
    </section>
  );
}
