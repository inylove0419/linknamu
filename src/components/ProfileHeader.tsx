import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.avatar}
        alt={`${profile.name} 프로필 사진`}
        width={176}
        height={176}
        preload
        className="h-40 w-40 rounded-full object-cover ring-4 ring-foreground/10 sm:h-44 sm:w-44"
      />
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 text-base text-foreground/70">{profile.bio}</p>
    </header>
  );
}
