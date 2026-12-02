"use client";

import { PostCategory } from "@/shared/cms/payload-types";
import { NavTabItemModel, NavTabs } from "@/shared/ui";
import { useSearchParams } from "next/navigation";

type BlogNavigationProps = {
  categoriesData: Array<PostCategory>;
};

export function BlogNavigation({ categoriesData }: BlogNavigationProps) {
  const searchParams = useSearchParams();
  const activeCategoryId = searchParams.get("category");

  const items: Array<NavTabItemModel> = [
    {
      id: undefined,
      label: "Все новости",
      href: "/blog",
      isActive: !activeCategoryId,
    },
    ...categoriesData.map<NavTabItemModel>((item) => ({
      id: item.id,
      label: item.label,
      href: { pathname: "/blog", query: { category: item.id } },
      isActive: activeCategoryId === item.id.toString(),
    })),
  ];

  return (
    <section className="flex justify-center border-b border-b-[oklch(0.9197_0.004_286.32)] xl:w-full">
      <NavTabs items={items} />
    </section>
  );
}
