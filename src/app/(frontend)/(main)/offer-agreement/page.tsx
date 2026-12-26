import { getPayloadClient } from "@/shared/cms";
import { getServerSideURL, mergeOpenGraph } from "@/shared/lib";
import { convertLexicalToHTML } from "@payloadcms/richtext-lexical/html";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient();
  const offerAgreement = await payload.findGlobal({
    slug: "offer-agreement",
  });

  const pageTitle = offerAgreement.title;
  const pageDescription =
    "Договор оферты клуба любителей волейбола: правила записи в секцию, стоимость занятий, порядок оплаты и возврата. Условия оказания услуг для учеников и родителей";
  const canonicalUrl = `${getServerSideURL()}/offer-agreement`;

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

// todo: попробовать сделать все-таки роут статичным, но с инкрементальным рендерингом (чтобы после изменений в cms,
// изменения сразу отображались без запуска нового билда)
export const dynamic = "force-dynamic";

export default async function OfferAgreement() {
  const payload = await getPayloadClient();
  const offerAgreement = await payload.findGlobal({ slug: "offer-agreement" });

  const { title, content } = offerAgreement;

  return (
    <article className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-5 py-5 xl:px-20">
      <h1 className="text-center text-2xl font-extrabold">{title}</h1>
      {content && (
        <div
          className="w-full [&_table]:overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: convertLexicalToHTML({ data: content }) }}
        />
      )}
    </article>
  );
}
