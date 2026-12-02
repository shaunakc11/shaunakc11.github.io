import fs from "fs"
import path from "path"
import { compileMDX } from "next-mdx-remote/rsc"
import rehypePrettyCode from "rehype-pretty-code";
import { JSXElementConstructor, ReactElement } from "react";

interface Post {
  content: ReactElement<any, string | JSXElementConstructor<any>>
  metaData: PostMetaData
  slug: string
}

interface PostMetaData {
  title: string
  date: string
  description: string
}

const getSlugs = (): string[] => {
  const slugs: string[] = []
  const files = fs.readdirSync(path.join("data/blogs"))
  const mdFxIles = files.filter((file) => file.endsWith(".mdx"))
  mdFxIles.map((filename: string) => {
    slugs.push(filename.replace('.mdx', ''))
  })
  return slugs
}

const getPostDataBySlug = async (slug: string): Promise<Post> => {
  const file = fs.readFileSync(path.join("data/blogs", `${slug}.mdx`), "utf-8")
  const { content, frontmatter } = await compileMDX({
    source: file,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        rehypePlugins: [
          [rehypePrettyCode,
            {
              theme: 'one-dark-pro',
              keepBackground: false,
              filterMetaString: (string: string) => string.replace(/filename="[^"]*"/, ""),
            }]
        ]
      }
    }
  })

  return {
    content,
    metaData: {
      title: frontmatter.title as string,
      date: frontmatter.date as string,
      description: frontmatter.description as string
    },
    slug
  }
}

export { getSlugs, getPostDataBySlug }