import { getServerSideURL, mergeOpenGraph } from "@/shared/lib";
import { ContainerWithShadow } from "@/shared/ui";
import { Hero } from "@/widgets/hero";
import { Advantages } from "@/widgets/advantages";
import { SignUpForWorkout } from "@/widgets/sign-up-for-workout";
import { Faq } from "@/widgets/faq";
import { GiftCertificates } from "@/widgets/gift-certificates";
import { Banner } from "@/widgets/banner";
import { Gallery } from "@/widgets/gallery";
import { Coaches } from "@/widgets/coaches";
import { Locations } from "@/widgets/locations";
import { Reviews } from "@/widgets/reviews";
import { MainPosts } from "@/widgets/main-posts";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const pageDescription =
    "Клуб любителей волейбола для детей и взрослыx. Профессиональные тренировки в Минске и Бресте Тренируем юных чемпионов и прокачиваем любителей любого уровня";

  return {
    description: pageDescription,
    openGraph: mergeOpenGraph({
      description: pageDescription,
    }),
    alternates: {
      canonical: getServerSideURL(),
    },
  };
}

// todo: попробовать сделать все-таки роут статичным, но с инкрементальным рендерингом (чтобы после изменений в cms,
// изменения сразу отображались без запуска нового билда)
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div>
      <Hero />
      <ContainerWithShadow className="rounded-b-none">
        <Advantages />
        <Reviews />
        <Coaches />
        <Locations />
        <SignUpForWorkout />
        <GiftCertificates />
        <ContainerWithShadow className="rounded-b-none">
          <MainPosts />
          <Gallery />
          <Faq />
          <Banner />
        </ContainerWithShadow>
      </ContainerWithShadow>
    </div>
  );
}
