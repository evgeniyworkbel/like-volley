"use client";

import { NavTabItemModel, NavTabs } from "@/shared/ui";
import { useSearchParams } from "next/navigation";

type TournamentTableNavigationProps = {
  divisionNames: string[];
};

export function TournamentTableNavigation({ divisionNames }: TournamentTableNavigationProps) {
  const searchParams = useSearchParams();
  const activeDivision = searchParams.get("division");

  const items: Array<NavTabItemModel> = divisionNames.map<NavTabItemModel>((item) => ({
    id: item,
    label: item,
    href: { pathname: "/tournament-table", query: { division: item } },
    isActive: activeDivision === item,
  }));

  return (
    <section className="flex justify-center border-b border-b-[oklch(0.9197_0.004_286.32)] xl:w-full">
      <NavTabs items={items} />
    </section>
  );
}
