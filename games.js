// ===== 게임 목록 =====
// 게임을 추가하려면 아래 배열에 { ... } 블록을 하나 더 넣으면 됩니다.
//
//  title : 상자에 표시될 게임 이름
//  desc  : 짧은 설명 (2~3줄 정도)
//  url   : Cloudflare Pages 주소  예) https://프로젝트이름.pages.dev/
//  image : 썸네일 사진 경로 (images 폴더에 넣고 "images/파일명.png")
//          또는 전체 URL. 비워두면 emoji + 색상 배경이 대신 표시됩니다.
//  emoji : 사진이 없을 때 보여줄 아이콘
//  tags  : 장르 태그 (선택)
window.GAMES = [
  {
    title: "Snake Rush",
    desc: "방향키로 뱀을 움직여 먹이를 먹고 점점 길어지세요. 벽과 꼬리에 닿으면 끝!",
    url: "https://snake-game.pages.dev/",
    image: "",
    emoji: "🐍",
    tags: ["아케이드", "1인"],
  },
  {
    title: "Block Breaker",
    desc: "패들로 공을 튕겨 벽돌을 모두 깨는 클래식 스타일 게임.",
    url: "https://block-breaker.pages.dev/",
    image: "",
    emoji: "🧱",
    tags: ["아케이드"],
  },
  {
    title: "Memory Cards",
    desc: "뒤집힌 카드의 짝을 최대한 빨리 맞춰 보세요. 기억력 테스트!",
    url: "https://memory-cards.pages.dev/",
    image: "",
    emoji: "🃏",
    tags: ["퍼즐"],
  },
  {
    title: "Jump Runner",
    desc: "장애물을 점프로 피하며 최대한 멀리 달리는 러너 게임.",
    url: "https://jump-runner.pages.dev/",
    image: "",
    emoji: "🏃",
    tags: ["러너", "액션"],
  },
];
