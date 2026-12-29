import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/posts";

export default function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return <p className="muted">Nothing here yet.</p>;
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li className="post-row" key={p.slug}>
          <div className="post-when mono">
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            <span className="muted">{p.minutes} min read</span>
          </div>
          <div className="post-text">
            <Link className="post-title" href={`/writing/${p.slug}/`}>
              {p.title}
            </Link>
            <p>{p.summary}</p>
          </div>
          {p.thumb && (
            <Link className="post-thumb" href={`/writing/${p.slug}/`} tabIndex={-1} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.thumb} alt="" loading="lazy" />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
