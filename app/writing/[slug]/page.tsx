import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary, type: "article" },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const i = all.findIndex((p) => p.slug === slug);
  const newer = i > 0 ? all[i - 1] : null;
  const older = i < all.length - 1 ? all[i + 1] : null;

  return (
    <article className="post">
      <header className="post-head">
        <p className="mono kicker">
          <Link href="/writing/">← Writing</Link>
        </p>
        <h1>{post.title}</h1>
        <p className="mono meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
        </p>
      </header>
      {post.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="post-cover" src={post.cover} alt={post.title} />
      )}
      <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
      <nav className="post-nav" aria-label="More writing">
        {newer && (
          <Link href={`/writing/${newer.slug}/`}>
            <span className="mono">Newer</span>
            {newer.title}
          </Link>
        )}
        {older && (
          <Link href={`/writing/${older.slug}/`}>
            <span className="mono">Older</span>
            {older.title}
          </Link>
        )}
      </nav>
    </article>
  );
}
