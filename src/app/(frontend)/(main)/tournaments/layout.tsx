import { Suspense } from "react";

import { TournamentsNavigation } from "@/features/tournaments-navigation";

export default async function TournamentsLayout({ children }: LayoutProps<"/tournaments">) {
  return (
    <div>
      <Suspense fallback={null}>
        <TournamentsNavigation />
      </Suspense>
      {children}
    </div>
  );
}
