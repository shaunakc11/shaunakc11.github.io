import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
export const metadata: Metadata = {
  title: "Shaunak C.",
  description:
    "Software engineer and CS student. Support Engineer at Vapi. Notes on databases, networking, operating systems and building things from scratch.",
};

const navLinks = [
  { href: "/blogs", label: "writing" },
  { href: "/works", label: "works" },
  { href: "/experience", label: "experience" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark bg-surface text-ink`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if (localStorage.getItem("theme") === "light") document.documentElement.classList.remove("dark"); } catch (_) {}`,
          }}
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col items-center overflow-x-hidden bg-surface text-ink">
        <nav className="sticky top-0 z-50 w-full border-b border-line bg-surface">
          <div className="mx-auto flex h-12 w-full max-w-site items-center justify-between px-4 sm:px-6">
            <Link href="/" className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
              Shaunak C.
            </Link>
            <div className="flex items-center gap-3 text-[13px] tabular-nums text-muted sm:gap-5">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`transition-colors hover:text-ink ${l.href === "/experience" ? "hidden sm:inline" : ""}`}
                >
                  {l.label}
                </Link>
              ))}
              <span className="h-4 w-px bg-line" aria-hidden />
              <ThemeToggle />
            </div>
          </div>
        </nav>

        <main className="relative z-20 flex flex-1 w-full max-w-site flex-col px-4 sm:px-6">
          {children}
        </main>

        <footer className="w-full max-w-site px-4 pb-10 pt-4 sm:px-6">
          <div className="flex flex-col gap-2 border-t border-line pt-4 text-[13px] tabular-nums text-faint sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} Shaunak C.</p>
            <div className="flex items-center gap-4">
              <a href="mailto:hello@shaunakc.com" className="transition-colors hover:text-ink">
                email
              </a>
              <a
                href="https://github.com/shaunakc11"
                rel="noopener noreferrer"
                target="_blank"
                className="transition-colors hover:text-ink"
              >
                github
              </a>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
