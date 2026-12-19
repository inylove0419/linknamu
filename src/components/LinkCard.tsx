import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  count: number; // 오른쪽에 보여 줄 클릭 수
  onOpen: () => void; // 카드를 눌러 링크를 열 때 호출
};

export default function LinkCard({ link, count, onOpen }: LinkCardProps) {
  // mailto: 같은 링크는 새 탭으로 열면 빈 탭만 남으므로 웹 주소일 때만 새 탭으로 엽니다.
  const isWeb = /^https?:\/\//.test(link.url);

  return (
    <a
      href={link.url}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={onOpen}
      // 가운데 버튼(휠)으로 새 탭에 열 때도 집계합니다.
      onAuxClick={(e) => e.button === 1 && onOpen()}
      className={[
        // 아이콘 | 가운데 제목 | 클릭 수 → 양옆 칸의 폭이 같아서 제목이 정확히 가운데 옵니다
        "grid min-h-15 w-full grid-cols-[3rem_1fr_3rem] items-center gap-3 px-5",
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
      <span aria-hidden="true" className="w-7 justify-self-start text-center text-lg leading-none">
        {link.icon}
      </span>
      <span className="text-center">{link.title}</span>
      <span className="justify-self-end text-xs font-medium whitespace-nowrap text-muted tabular-nums">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
