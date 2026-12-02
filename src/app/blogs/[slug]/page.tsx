import { getPostDataBySlug, getSlugs } from "@/lib/utils"
import Link from "next/link"

export async function generateStaticParams() {
  const postSlugs = getSlugs()
  return postSlugs.map((post) => (
    { slug: post }
  ))
}

const Page = async ({
  params
}: {
  params: {
    slug: string
  }
}) => {

  const post = await getPostDataBySlug(params.slug)
  return (
    <article className="w-full max-w-[720px] pb-12 pt-10 prose prose-neutral prose-headings:font-sans prose-h1:text-[30px] prose-h1:font-semibold prose-h1:leading-tight prose-h1:tracking-[-0.02em] prose-pre:p-0 sm:pt-16
    prose-pre:pt-3 prose-pre:pb-3 prose-pre:bg-[#1e1e1e]
  prose-figcaption:bg-neutral-100 prose-figcaption:text-neutral-700
 prose-figcaption:font-medium
    prose-pre:rounded-t-none
  prose-strong:text-neutral-950
  text-neutral-800
  prose-h1:text-neutral-950
  prose-h2:text-neutral-950
  prose-h3:text-neutral-950
  prose-h4:text-neutral-950
  prose-h5:text-neutral-950
  prose-h6:text-neutral-950
  prose-hr:mt-3
  prose-hr:mb-3
  prose-hr:border-border
  prose-code:text-neutral-900
  prose-a:text-neutral-900
  prose-pre:text-neutral-200
  [&_pre_code]:text-inherit
  dark:prose-invert
  dark:prose-headings:text-neutral-50
  dark:prose-strong:text-neutral-50
  dark:prose-code:text-neutral-100
  dark:prose-a:text-neutral-100
  dark:prose-figcaption:bg-neutral-800
  dark:prose-figcaption:text-neutral-300
     ">
      <Link href="/blogs" className="not-prose text-[13px] text-faint no-underline transition-colors hover:text-ink">
        ← Writing
      </Link>
      <h1 className="mb-3 mt-4">{post.metaData.title}</h1>
      <div className="not-prose mb-10 flex gap-2 text-[13px] tabular-nums text-faint">
        <time dateTime={post.metaData.date}>
          {new Date(post.metaData.date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC",
          })}
        </time>
      </div>
      {post.content}
    </article>
  )
}
export default Page


