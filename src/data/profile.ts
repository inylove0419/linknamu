// 보여 주기용 더미 데이터입니다. 실제 내용은 이 파일만 고치면 페이지에 반영됩니다.
// 프로필 사진을 바꾸려면 public/ 폴더에 이미지를 넣고 avatar 경로를 바꾸세요.

export type Profile = {
  name: string;
  bio: string;
  avatar: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: string; // 제목 앞에 붙는 이모지
};

export const profile: Profile = {
  name: "홍석한",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  avatar: "/profile.png",
};

export const links: LinkItem[] = [
  { id: "github", title: "깃허브", url: "https://github.com/inylove0419", icon: "💡" },
  { id: "blog", title: "블로그", url: "https://naver.com", icon: "🟩" },
  { id: "email", title: "이메일", url: "mailto:inylove0419@gmail.com", icon: "📬" },
];
