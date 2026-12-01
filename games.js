// ===== 게임 목록 =====
// 게임을 추가하려면 아래 배열에 { ... } 블록을 하나 더 넣으면 됩니다.
//
//  title : 상자에 표시될 게임 이름
//  notice: 설명 위에 작게 표시할 안내 문구 (선택)
//  desc  : 짧은 설명 (2~3줄 정도)
//  url   : Cloudflare Pages 주소  예) https://프로젝트이름.pages.dev/
//  image : 썸네일 사진 경로 (images 폴더에 넣고 "images/파일명.jpg")
//          또는 전체 URL. 비워두면 emoji + 색상 배경이 대신 표시됩니다.
//  emoji : 사진이 없을 때 보여줄 아이콘
//  tags  : 장르 태그 (선택)
window.GAMES = [
  {
    title: "별빛 탄막기",
    notice: "비영리이며 탄막기는 동방프로젝트를 참고로 하여 제작",
    desc: "쏟아지는 별빛 탄막을 피하며 적을 격추하는 슈팅 게임. Z로 샷, X로 봄, Shift로 저속 이동!",
    url: "https://starlight-barrage-pages.pages.dev/",
    image: "images/starlight-barrage.jpg",
    emoji: "🌟",
    tags: ["슈팅", "탄막"],
  },
  {
    title: "반딧불 미로",
    desc: "반딧불이 루미가 되어 밤 정원의 꽃가루를 모으세요. 등불꽃을 먹으면 도깨비불을 거꾸로 잡을 수 있어요.",
    url: "https://firefly-maze.pages.dev/",
    image: "images/firefly-maze.jpg",
    emoji: "✨",
    tags: ["미로", "아케이드"],
  },
  {
    title: "BLOCKFALL",
    desc: "떨어지는 블록을 회전시켜 줄을 채우고 지우는 낙하 블록 퍼즐. 홀드와 하드 드롭 지원.",
    url: "https://cf-webgame-tetris.pages.dev/",
    image: "images/blockfall.jpg",
    emoji: "🧱",
    tags: ["퍼즐"],
  },
  {
    title: "Neon Pinball",
    desc: "플리퍼로 공을 튕겨 범퍼를 맞히고, 소용돌이 구멍 두 곳을 모두 채워 잭팟을 노려보세요!",
    url: "https://neon-pinball-czk.pages.dev/",
    image: "images/neon-pinball.jpg",
    emoji: "🪩",
    tags: ["핀볼", "아케이드"],
  },
];
