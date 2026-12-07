"use client";

import { NavTabItemModel, NavTabs } from "@/shared/ui";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories } from "../model/config";
import { useLayoutEffect } from "react";
import { Route } from "next";

export function TournamentsNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category");
  const items: Array<NavTabItemModel> = [
    {
      id: categories.tournamentTable,
      label: "Турнирная таблица",
      href: { pathname: "/tournaments", query: { category: categories.tournamentTable } },
      isActive: activeCategory === categories.tournamentTable,
    },
  ];

  const createQueryString = (key: string, value: string): string => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    return params.toString();
  };

  useLayoutEffect(() => {
    if (!activeCategory) {
      const newQuery = createQueryString("category", categories.tournamentTable);
      const newPathname = `${pathname}?${newQuery}` as Route;
      router.push(newPathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="flex justify-center border-b border-b-[oklch(0.9197_0.004_286.32)] xl:w-full">
      <NavTabs items={items} />
    </section>
  );
}
