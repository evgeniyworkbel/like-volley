import { tournamentsNavCategories } from "@/features/tournaments-navigation";
import { getPayloadClient } from "@/shared/cms";
import { getServerSideURL, mergeOpenGraph } from "@/shared/lib";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const pageTitle = "Турниры";
  const pageDescription =
    "Турниры клуба любителей волейбола: турнирная таблица, расписание и результаты матчей, прямые трансляции, статистика команд и рейтинг лучших игроков. Вся жизнь клуба — на одном экране";
  const canonicalUrl = `${getServerSideURL()}/tournaments`;

  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: mergeOpenGraph({
      title: pageTitle,
      url: canonicalUrl,
      description: pageDescription,
    }),
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export const dynamic = "force-dynamic";

type TournamentsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function Tournaments({ searchParams }: TournamentsPageProps) {
  const { category } = await searchParams;
  const payload = await getPayloadClient();
  const tournamentTable = await payload.findGlobal({
    slug: "tournament-table",
  });

  return (
    category === tournamentsNavCategories.tournamentTable && (
      <article className="flex flex-col gap-16 px-5 py-10 xl:px-20 xl:py-12">
        {tournamentTable.divisions?.map((item) => {
          return (
            <section key={item.id} className="flex flex-col items-center gap-3 xl:gap-5">
              <h2 className="text-3xl font-bold capitalize">{item.divisionName}</h2>
              <div className="grid grid-cols-1 gap-x-20 gap-y-5 xl:grid-cols-2">
                {item.subgroups?.map((element) => {
                  return (
                    <section key={element.id}>
                      <h3 className="mb-4 text-xl font-medium">{element.subgroupName}</h3>
                      <div className="overflow-x-auto" tabIndex={0}>
                        <table className="w-full border border-black text-center">
                          <thead className="bg-black text-white">
                            <tr>
                              <th className="p-3 font-medium">№</th>
                              <th className="p-3 font-medium">Команда</th>
                              <th className="p-3 font-medium">Рейтинг</th>
                              <th className="p-3 text-left font-medium">Тренер</th>
                            </tr>
                          </thead>
                          <tbody>
                            {element.teamResults?.map((result, index) => {
                              const coach =
                                typeof result.coach === "object" ? result.coach?.fullName : "";
                              return (
                                <tr key={result.id}>
                                  <td className="border border-black/40 p-3 font-normal">
                                    {index + 1}
                                  </td>
                                  <td className="border border-black/40 p-3 font-normal">
                                    {result.teamName}
                                  </td>
                                  <td className="border border-black/40 p-3 font-semibold">
                                    {result.score}
                                  </td>
                                  <td className="border border-black/40 p-3 text-left font-normal">
                                    {coach}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  );
                })}
              </div>
            </section>
          );
        })}
      </article>
    )
  );
}
