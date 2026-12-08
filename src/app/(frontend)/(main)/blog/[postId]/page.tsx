import Image from "next/image";
import { convertLexicalToHTML } from "@payloadcms/richtext-lexical/html";
import { DateWithReadTime } from "@/entities/blog";
import { getPayloadClient, toImgAttrs } from "@/shared/cms";
import { PopularPosts } from "@/widgets/popular-posts";
import { SharePost } from "@/features/share-post";
import { Metadata } from "next";
import { getServerSideURL, mergeOpenGraph } from "@/shared/lib";
import { MAX_SEO_DESCRIPTION_LENGTH, MAX_SEO_TITLE_LENGTH } from "@/shared/constants";

export async function generateMetadata({ params }: PageProps<"/blog/[postId]">): Promise<Metadata> {
  const { postId } = await params;
  const payload = await getPayloadClient();
  const post = await payload.findByID({
    collection: "posts",
    id: postId,
  });

  const postTitle = post.title.slice(0, MAX_SEO_TITLE_LENGTH);
  const postDescription = post.shortDescription.slice(0, MAX_SEO_DESCRIPTION_LENGTH);
  const mainPhoto =
    typeof post.mainPhoto === "object" && "url" in post.mainPhoto ? post.mainPhoto : undefined;
  const ogImages = mainPhoto && mainPhoto.url ? [{ url: mainPhoto.url }] : undefined;
  const canonicalUrl = `${getServerSideURL()}/blog/${postId}`;

  return {
    title: postTitle,
    description: postDescription,
    openGraph: mergeOpenGraph({
      title: postTitle,
      images: ogImages,
      url: canonicalUrl,
      description: postDescription,
    }),
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function Post({ params }: PageProps<"/blog/[postId]">) {
  const { postId } = await params;
  const payload = await getPayloadClient();
  const post = await payload.findByID({
    collection: "posts",
    id: postId,
  });
  const { src, alt } = toImgAttrs(post.mainPhoto);

  return (
    <article>
      <section className="flex flex-col">
        <div className="flex flex-col gap-5 px-5 py-6 xl:px-20 xl:py-12">
          <SharePost className="w-fit xl:hidden" />
          <div className="flex items-center justify-between">
            <DateWithReadTime date={post.createdAt} readTime={post.readTime} />
            <SharePost className="hidden xl:flex" />
          </div>
          <div className="flex flex-col gap-8">
            <hgroup className="flex flex-col gap-5">
              <h1 className="text-5xl leading-11 font-bold wrap-anywhere">{post.title}</h1>
              <p className="text-lg text-foreground-secondary">{post.shortDescription}</p>
            </hgroup>
            <div className="flex flex-col xl:gap-3">
              <Image
                src={src}
                alt={alt}
                width={900}
                height={600}
                className="mx-auto max-h-200 rounded-xl object-contain"
              />
              {post.mainPhotoMadeBy && (
                <p className="text-right text-base text-foreground-secondary">
                  Фото сделано: {post.mainPhotoMadeBy}
                </p>
              )}
            </div>
          </div>
          <div dangerouslySetInnerHTML={{ __html: convertLexicalToHTML({ data: post.content }) }} />
        </div>
        <PopularPosts />
      </section>
    </article>
  );
}
