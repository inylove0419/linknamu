import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

const linkIds = new Set(links.map((link) => link.id));

// 모든 링크의 클릭 수를 한 번에 돌려줍니다. 예: { "github": 42, "blog": 0, "email": 3 }
export async function GET() {
  await connection(); // 빌드 때 미리 만들지 않고, 요청이 올 때마다 DB에서 읽습니다.

  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find({ _id: { $in: [...linkIds] } }).toArray();

    // 아직 한 번도 눌리지 않은 링크는 DB에 문서가 없으므로 0으로 채웁니다.
    const counts: Record<string, number> = Object.fromEntries([...linkIds].map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("클릭 수 조회 실패:", err);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// 링크 하나의 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다. 요청 본문: { "id": "github" }
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const id = body && typeof body === "object" && "id" in body ? body.id : undefined;

  // profile.ts에 있는 링크만 받아서, 아무 id로나 문서가 만들어지는 것을 막습니다.
  if (typeof id !== "string" || !linkIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    const doc = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("클릭 수 저장 실패:", err);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
