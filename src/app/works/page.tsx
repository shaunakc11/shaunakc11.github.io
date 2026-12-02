import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

const projects = [
  {
    name: "Raycore",
    description: "A small Wolfenstein-style raycaster written in C with SDL2.",
    href: "/blogs/raycasting-from-scratch",
    image: "/blogs/raycore/raycore-demo.gif",
  },
  {
    name: "Lunetra",
    description: "A set of AI tools for customer support teams.",
    href: "https://lunetrahq.com/",
    image: "/works/lunetra.png",
  },
  {
    name: "Fortsec",
    description: "A zero-knowledge AES-256 encrypted vault for storing text securely.",
    href: "https://vault.shaunakc.com/",
    image: "/works/fortsec-vault.png",
  },
  {
    name: "Aurbit",
    description: "A social site where people post text and photos, like, comment, share and save posts.",
    href: "https://aurbit.shaunakc.com/",
    image: "/works/aurbit.png",
  },
];

export default function Page() {
  return (
    <div className="pb-12 pt-10 sm:pt-16">
      <PageHeader title="Works" subtitle="Products, experiments, and shipped projects." />
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {projects.map((p) => {
          const body = (
            <>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-cell-alt ring-1 ring-inset ring-black/[0.06] dark:ring-white/[0.06]">
                <Image
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  fill
                  sizes="(min-width: 640px) 480px, 100vw"
                  unoptimized={p.image.endsWith(".gif")}
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100 dark:brightness-[.88]"
                />
              </div>
              <div className="mt-3">
                <h2 className="text-[15px] font-medium text-ink">{p.name}</h2>
                <p className="text-[14.5px] leading-6 text-muted">{p.description}</p>
              </div>
            </>
          );
          return p.href.startsWith("/") ? (
            <Link key={p.name} href={p.href} className="group block">
              {body}
            </Link>
          ) : (
            <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="group block">
              {body}
            </a>
          );
        })}
      </div>
    </div>
  );
}
