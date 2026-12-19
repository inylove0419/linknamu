import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 아래로 떨어지는 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-14px_rgb(140_80_45_/_0.45),0_2px_6px_rgb(140_80_45_/_0.08)]">
        <Image
          src={profile.avatar}
          alt={`${profile.name} 프로필 사진`}
          width={128}
          height={128}
          preload
          className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="mt-6 text-[1.625rem] leading-tight font-bold tracking-tight">
        {profile.name}
      </h1>
      <p className="mt-2.5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">
        {profile.bio}
      </p>
    </header>
  );
}
