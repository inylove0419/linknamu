import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[26rem] flex-1 flex-col px-7 pt-16 pb-20 sm:px-8 sm:pt-24">
      <ProfileHeader profile={profile} />

      <nav aria-label="링크 목록" className="mt-12">
        <LinkList links={links} />
      </nav>
    </main>
  );
}
