/*
import Link from "next/link";

const groups = [["working on", ["Vapi", "getting better at debugging production systems", "writing more about systems"]], ["learning", ["operating systems", "networking", "distributed systems", "C and databases"]], ["building", ["Raycore", "small experiments that help me learn by rebuilding"]], ["outside computers", ["getting stronger", "walking more", "figuring out where to travel next"]]];

export default function NowPage() {
  return <article className="mx-auto w-full max-w-2xl py-12 sm:py-20"><p className="text-sm text-neutral-500">A small status page</p><h1 className="mt-4 text-5xl font-medium leading-none tracking-[-.06em] text-neutral-950 sm:text-6xl">now</h1><p className="mt-6 max-w-xl text-lg leading-8 text-neutral-700">A snapshot of what has my attention lately. It&apos;s intentionally more human than a résumé.</p><div className="mt-12 space-y-10">{groups.map(([heading, items]) => <section key={heading as string} className="border-t border-neutral-200 pt-5"><h2 className="text-2xl font-medium tracking-[-.04em] text-neutral-900">{heading}</h2><ul className="mt-4 space-y-2 text-base leading-7 text-neutral-700">{(items as string[]).map(item => <li key={item}>— {item}</li>)}</ul></section>)}</div><p className="mt-12 text-sm text-neutral-500">Last updated October 2026.</p><Link href="/" className="mt-5 inline-block text-sm underline underline-offset-4 hover:text-neutral-500">← Back home</Link></article>;
}
*/

// Kept as an empty route while the Now page is parked.
export default function NowPage() {
  return null;
}
