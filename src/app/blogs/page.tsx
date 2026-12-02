import Link from "next/link";
import { getPostDataBySlug, getSlugs } from "@/lib/utils";
import { PageHeader } from "@/components/PageHeader";

const fmt = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export default async function Page() {
  const posts = await Promise.all(getSlugs().map((slug) => getPostDataBySlug(slug)));
  posts.sort((a, b) => b.metaData.date.localeCompare(a.metaData.date));

  // group posts by year, newest first
  const years = new Map<string, typeof posts>();
  for (const post of posts) {
    const y = post.metaData.date.slice(0, 4);
    years.set(y, [...(years.get(y) ?? []), post]);
  }

  return (
    <div className="pb-12 pt-10 sm:pt-16">
      <PageHeader title="Writing" subtitle="Notes on systems, infrastructure, and backend engineering." />
      {Array.from(years.entries()).map(([year, list], i) => (
        <section key={year} className={i === 0 ? "pt-8" : "mt-10 border-t border-line pt-8"}>
          <h2 className="mb-3 text-[15px] tabular-nums text-faint">{year}</h2>
          <ul className="dim-list">
            {list.map((post) => (
              <li key={post.slug}>
                <Link href={`/blogs/${post.slug}`} className="block py-2.5">
                  <div className="flex items-baseline gap-3 text-[15px]">
                    <span className="min-w-0 text-ink">{post.metaData.title}</span>
                    <span className="leader" />
                    <time dateTime={post.metaData.date} className="shrink-0 text-[14px] tabular-nums text-faint">
                      {fmt(post.metaData.date)}
                    </time>
                  </div>
                  <p className="mt-0.5 line-clamp-1 max-w-[60ch] text-[14px] text-muted">{post.metaData.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
