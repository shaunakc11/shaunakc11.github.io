import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPostDataBySlug, getSlugs } from "@/lib/utils";
import { experiences } from "@/lib/experiences";
import { Raycaster } from "@/components/Raycaster";

const projects = [
  {
    name: "Raycore",
    description: "Wolfenstein-style raycaster in C and SDL2.",
    meta: "C / SDL2",
    href: "/blogs/raycasting-from-scratch",
    linkLabel: "read the write-up",
    image: "/blogs/raycore/raycore-demo.gif",
  },
  {
    name: "Lunetra",
    description: "AI tools for customer support teams.",
    meta: "lunetrahq.com",
    href: "https://lunetrahq.com/",
    linkLabel: "lunetrahq.com",
    image: "/works/lunetra.png",
  },
  {
    name: "Fortsec",
    description: "Zero-knowledge AES-256 encrypted vault.",
    meta: "vault.shaunakc.com",
    href: "https://vault.shaunakc.com/",
    linkLabel: "vault.shaunakc.com",
    image: "/works/fortsec-vault.png",
  },
  {
    name: "Aurbit",
    description: "Small social network with posts and photos.",
    meta: "aurbit.shaunakc.com",
    href: "https://aurbit.shaunakc.com/",
    linkLabel: "aurbit.shaunakc.com",
    image: "/works/aurbit.png",
  },
];

const now = [
  { key: "work", value: "Working across support and engineering at Vapi" },
  { key: "interested in", value: "Operating systems, databases, networking, and distributed systems" },
  { key: "side projects", value: "Building things from scratch, mostly out of curiosity" },
  { key: "outside work", value: "Lifting, learning to make videos, and wanting to travel more" },
];

const heroFacts: { label: string; value: string; href?: string }[] = [
  { label: "now", value: "Support Engineer, Vapi" },
  { label: "since", value: "Jan 2026" },
  { label: "email", value: "hello@shaunakc.com", href: "mailto:hello@shaunakc.com" },
  { label: "github", value: "shaunakc11", href: "https://github.com/shaunakc11" },
];

const linkCls =
  "underline decoration-line underline-offset-[3px] transition-colors hover:decoration-ink";

function SectionHead({ title, aside }: { title: string; aside?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-baseline justify-between">
      <h2 className="text-[15px] text-faint">{title}</h2>
      {aside ? <div className="text-[13px] text-faint">{aside}</div> : null}
    </div>
  );
}

export default async function Page() {
  const posts = await Promise.all(getSlugs().map((slug) => getPostDataBySlug(slug)));
  posts.sort((a, b) => b.metaData.date.localeCompare(a.metaData.date));

  return (
    <div className="pb-12 pt-10 sm:pt-16">
      {/* Hero */}
      <section className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-12">
        <div className="flex flex-col">
          <div className="flex items-center gap-4">
            <Image
              src="/pfp.jpg"
              alt="Shaunak"
              width={52}
              height={52}
              priority
              className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
            />
            <div>
              <h1 className="text-[20px] font-semibold leading-tight tracking-[-0.015em] text-ink">Shaunak C.</h1>
              <p className="mt-0.5 text-[13px] text-muted">software engineer, cs student</p>
            </div>
          </div>
          <p className="mt-6 text-[15.5px] leading-[1.7] text-muted">
            <span className="text-ink">
              I&apos;m a software engineer and CS student, currently working at Vapi.
            </span>{" "}
            I like knowing how software works underneath, and I learn it best by rebuilding small versions of things
            from scratch.
          </p>
          <ul className="mt-5">
            {heroFacts.map((f) => {
              const row = (
                <>
                  <span className="w-[72px] shrink-0 text-faint">{f.label}</span>
                  <span className="min-w-0 truncate text-ink">{f.value}</span>
                  {f.href ? (
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 self-center text-faint opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  ) : null}
                </>
              );
              const cls = "group flex items-baseline gap-3 py-1.5 text-[13px]";
              return (
                <li key={f.label}>
                  {f.href ? (
                    <a href={f.href} target={f.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
                      {row}
                    </a>
                  ) : (
                    <div className={cls}>{row}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <figure>
          <div className="overflow-hidden rounded-lg">
            <Raycaster />
          </div>
          <figcaption className="mt-3 px-0 py-0 text-[13.5px] leading-6 text-muted">
            A small JavaScript port of the idea behind Raycore, a raycaster I wrote in C. Click to walk around, or
            read{" "}
            <Link href="/blogs/raycasting-from-scratch" className={`${linkCls} text-ink`}>
              Building a Raycaster from Scratch
            </Link>{" "}
            to see how it works.
          </figcaption>
        </figure>
      </section>

      {/* About */}
      <section className="mt-12 border-t border-line pt-8">
        <SectionHead title="About" />
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-12">
          <div className="space-y-4 text-[15.5px] leading-[1.7] text-muted">
            <p>
              I started out building random things on the internet, mostly websites. Over time, I got more interested
              in the backend and eventually the systems underneath it.
            </p>
            <p>
              I use this space to share things I&apos;ve built and occasionally write about what I learn.
            </p>
          </div>
          <div>
            <dl className="space-y-2.5">
              {now.map((row) => (
                <div key={row.key} className="grid grid-cols-[100px_1fr] gap-3">
                  <dt className="pt-[3px] text-[12px] text-faint">{row.key}</dt>
                  <dd className="text-[14px] leading-6 text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mt-12 border-t border-line pt-8">
        <SectionHead
          title="Projects"
          aside={
            <Link href="/works" className="transition-colors hover:text-ink">
              all works
            </Link>
          }
        />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {projects.map((p) => {
            const internal = p.href.startsWith("/");
            const body = (
              <>
                <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-cell-alt ring-1 ring-inset ring-black/[0.06] dark:ring-white/[0.06]">
                  <Image
                    src={p.image}
                    alt={`${p.name} screenshot`}
                    fill
                    sizes="(min-width: 640px) 480px, 100vw"
                    unoptimized={p.image.endsWith(".gif")}
                    className="object-cover object-top dark:brightness-[.88] transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="text-[15px] font-medium text-ink">{p.name}</h3>
                  <p className="text-[14.5px] leading-6 text-muted">{p.description}</p>
                </div>
              </>
            );
            const cls = "group block";
            return internal ? (
              <Link key={p.name} href={p.href} className={cls}>
                {body}
              </Link>
            ) : (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {body}
              </a>
            );
          })}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-12 border-t border-line pt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-[15px] text-faint">Experience</h2>
          <Link href="/experience" className="text-[13px] text-faint transition-colors hover:text-ink">
            details
          </Link>
        </div>
        <ul className="dim-list">
          {experiences.map((exp, i) => (
            <li key={`${exp.company}-${i}`} className="flex items-baseline gap-3 py-2 text-[15px]">
              <span className="shrink-0 font-medium text-ink">{exp.company}</span>
              <span className="hidden truncate text-muted sm:inline">{exp.role}</span>
              <span className="leader" />
              <span className="shrink-0 text-[14px] tabular-nums text-faint">{exp.date}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Writing */}
      <section className="mt-12 border-t border-line pt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-[15px] text-faint">Writing</h2>
          <Link href="/blogs" className="text-[13px] text-faint transition-colors hover:text-ink">
            all {posts.length} posts
          </Link>
        </div>
        <ul className="dim-list">
          {posts.slice(0, 5).map((post) => (
            <li key={post.slug}>
              <Link href={`/blogs/${post.slug}`} className="flex items-baseline gap-3 py-2 text-[15px]">
                <span className="min-w-0 truncate text-ink">{post.metaData.title}</span>
                <span className="leader" />
                <time dateTime={post.metaData.date} className="shrink-0 text-[14px] tabular-nums text-faint">
                  {new Date(post.metaData.date).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section className="mt-12 border-t border-line pt-8">
        <h2 className="mb-4 text-[15px] text-faint">Elsewhere</h2>
        <p className="text-[15px] text-muted">
          Easiest way to reach me is{" "}
          <a href="mailto:hello@shaunakc.com" className={`${linkCls} text-ink`}>
            email
          </a>
          . Code lives on{" "}
          <a href="https://github.com/shaunakc11" target="_blank" rel="noreferrer" className={`${linkCls} text-ink`}>
            GitHub
          </a>
          .
        </p>
      </section>
    </div>
  );
}
