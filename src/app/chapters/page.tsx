import { SiteFooter } from "@/components/page-blocks/site-footer";
import { SiteHeader } from "@/components/page-blocks/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chapters | Digital Ground Game",
  description: "Express interest in starting a Digital Ground Game chapter.",
};

export default function ChapterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-near-white-blue text-charcoal">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-3 pb-16 pt-8 sm:px-6 sm:pt-10">
        <iframe
          className="block h-[85svh] min-h-[30rem] w-full border-0"
          src="https://docs.google.com/forms/d/e/1FAIpQLScGFK-J966afTLKgg1Q1iS-Kjdpg9buhkYYoLYuMbAhO-gKQg/viewform?embedded=true"
          title="Digital Ground Game Chapter Interest Form"
        />
        <p className="type-small-body mt-6 px-3 text-center">
          <a
            className="text-brand-blue underline hover:text-dark-blue"
            href="https://forms.gle/jKBSCACJQ7n12ggL9"
            rel="noopener noreferrer"
            target="_blank"
          >
            Open the chapter interest form in Google Forms
          </a>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
