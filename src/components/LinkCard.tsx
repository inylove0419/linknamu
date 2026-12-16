import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-14 w-full items-center justify-center rounded-xl border border-foreground/15 bg-foreground/[0.03] px-5 text-base font-medium transition hover:-translate-y-0.5 hover:bg-foreground/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      {link.title}
    </a>
  );
}
