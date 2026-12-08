import Link from "next/link";
import { LinkHref } from "../types";
import { cn } from "../lib";

export type NavTabItemModel = {
  id?: number | string;
  label: string;
  href: LinkHref;
  isActive: boolean;
};

type NavTabsProps = {
  items: Array<NavTabItemModel>;
};

export function NavTabs({ items }: NavTabsProps) {
  return (
    <section className="flex justify-center border-b border-b-[oklch(0.9197_0.004_286.32)] xl:w-full">
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={cn(
            "flex border-b-2 border-transparent px-3 py-3.5 text-sm text-foreground-secondary",
            { "border-b-accent-orange font-medium text-foreground": item.isActive },
          )}
        >
          {item.label}
        </Link>
      ))}
    </section>
  );
}
