import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // mailto: 같은 링크는 새 탭으로 열면 빈 탭만 남으므로 웹 주소일 때만 새 탭으로 엽니다.
  const isWeb = /^https?:\/\//.test(link.url);

  return (
    <a
      href={link.url}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      className={[
        // 아이콘 | 가운데 제목 | 같은 폭의 빈칸 → 제목이 정확히 가운데 오도록
        "grid min-h-15 w-full grid-cols-[1.75rem_1fr_1.75rem] items-center gap-3 px-5",
        // 글래스모피즘: 반투명 흰 면 + 배경 흐림 + 밝은 테두리 + 옅은 그림자
        "rounded-2xl border border-white/70 bg-white/45 backdrop-blur-xl backdrop-saturate-150",
        "shadow-[0_8px_24px_-12px_rgb(140_80_45_/_0.25),inset_0_1px_0_rgb(255_255_255_/_0.6)]",
        "text-[0.9375rem] font-semibold tracking-tight",
        // 절제된 호버: 살짝 밝아지고 1px만 떠오름
        "transition duration-200 ease-out hover:-translate-y-px hover:bg-white/60",
        "hover:shadow-[0_12px_28px_-12px_rgb(140_80_45_/_0.32),inset_0_1px_0_rgb(255_255_255_/_0.7)]",
        "active:translate-y-0 active:bg-white/55 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60",
      ].join(" ")}
    >
      <span aria-hidden="true" className="text-center text-lg leading-none">
        {link.icon}
      </span>
      <span className="text-center">{link.title}</span>
      <span aria-hidden="true" />
    </a>
  );
}
