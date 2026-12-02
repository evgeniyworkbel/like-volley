import { SectionTitle } from "@/shared/ui";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";

export default function NotFound() {
  return (
    <div>
      <Header />
      <main className="flex flex-col items-center gap-12 py-25.5 font-bold xl:gap-21 xl:py-10">
        <h1 className="font-shantell text-[74px] text-foreground md:text-9xl">
          4<span className="text-accent-orange">0</span>4
        </h1>
        <SectionTitle className="text-2xl md:text-[40px]">Страница не найдена :(</SectionTitle>
        <video autoPlay muted playsInline>
          <source src="/not-found/animated-ball.webm" />
          <source src="/not-found/animated-ball.mp4" />
        </video>
      </main>
      <Footer />
    </div>
  );
}
