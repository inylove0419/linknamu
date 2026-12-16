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
};

export const profile: Profile = {
  name: "홍길동",
  bio: "한 줄 소개를 여기에 적어 주세요.",
  avatar: "/avatar-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];
