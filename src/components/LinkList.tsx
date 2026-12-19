"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 클릭 수는 줄어들지 않으므로, 늦게 도착한 옛 값이 새 값을 덮어쓰지 않도록 큰 쪽을 남깁니다.
function mergeCounts(prev: Counts, next: Counts): Counts {
  const merged = { ...prev };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 비어 있고, 카드에는 0회로 보입니다.
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Counts>;
      })
      .then((data) => setCounts((prev) => mergeCounts(prev, data)))
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.error("클릭 수를 불러오지 못했습니다:", err);
      });
    return () => controller.abort();
  }, []);

  function recordClick(id: string) {
    // keepalive: mailto: 처럼 페이지를 떠나는 링크여도 요청이 끝까지 전송됩니다.
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ id: string; count: number }>;
      })
      .then(({ count }) => setCounts((prev) => mergeCounts(prev, { [id]: count })))
      .catch((err) => console.error("클릭 수를 저장하지 못했습니다:", err));
  }

  return (
    <ul className="flex flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onOpen={() => recordClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
