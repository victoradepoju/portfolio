import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import PostList from "@/components/PostList";

export const metadata: Metadata = {
  title: "Writing",
  description: "Articles by Victor Adepoju on backend engineering.",
};

export default function WritingIndex() {
  return (
    <>
      <section className="block page-head">
        <h1 className="page-title">Writing</h1>
        <p className="lede small">
          Notes on payments, data migration and building systems people depend on.
        </p>
      </section>
      <section className="block">
        <div className="wide">
          <PostList posts={getAllPosts()} />
        </div>
      </section>
    </>
  );
}
