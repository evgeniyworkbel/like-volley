import Image from "next/image";
import Link from "next/link";
import { getPayloadClient } from "@/shared/cms";
import { navLinks } from "@/shared/constants";
import { cn } from "@/shared/lib";
import { Container } from "@/shared/ui";
import { Navbar } from "./navbar";
import { MobileMenu } from "./mobile-menu";

export async function Header() {
  const payload = await getPayloadClient();
  const companyInfo = await payload.findGlobal({ slug: "company-info" });

  return (
    <header
      className={cn(
        "sticky top-0 z-20 bg-background/60 text-accent-orange shadow-[1px_2px_6px_0_oklch(0_0_0/0.12)] backdrop-blur-sm has-data-[menu-open='true']:bg-background has-data-[menu-open='true']:backdrop-blur-none",
      )}
    >
      <Container className="flex items-center justify-between py-0.5 pr-12 pl-6 xl:px-20">
        <Link href={navLinks.home.href}>
          <Image
            src="/logo.svg"
            width={122}
            height={76}
            alt="Логотип клуба любителей волейбола Like Volley"
          />
        </Link>
        <Navbar className="hidden xl:flex" data={companyInfo} />
        <MobileMenu data={companyInfo} />
      </Container>
    </header>
  );
}
