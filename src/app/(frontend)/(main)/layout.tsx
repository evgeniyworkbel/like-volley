import { Container } from "@/shared/ui";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="grow">
        <Container>{children}</Container>
      </main>
      <Footer />
    </div>
  );
}
