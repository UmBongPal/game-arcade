# 🎮 Game Arcade — 웹게임 메인 홈페이지

Cloudflare Pages(`*.pages.dev`)에 올린 웹게임들을 카드(사진 + 설명)로 모아 보여주고,
카드를 누르면 해당 게임 사이트로 이동하는 메인 페이지입니다.
로그인은 Supabase로 처리합니다: **Google 로그인** 또는 **게스트로 시작**해야 게임에 들어갈 수 있습니다.

## 파일 구성
| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 뼈대 + 로그인 창 |
| `style.css` | 디자인 |
| `app.js` | 카드 그리기, 검색, 로그인/게스트 처리 |
| `games.js` | **게임 목록 (여기만 고치면 게임 추가/수정)** |
| `config.js` | **Supabase URL / anon 키, 사이트 제목** |
| `images/` | 게임 썸네일 사진 넣는 폴더 |

빌드 과정이 없는 순수 정적 사이트라서 Cloudflare Pages에 그대로 올리면 됩니다.

## 1. 게임 추가하기
`games.js`에 블록을 추가합니다.
```js
{
  title: "내 게임",
  desc: "게임 설명",
  url: "https://내게임프로젝트.pages.dev/",
  image: "images/my-game.png",
  emoji: "🎯",
  tags: ["퍼즐"],
},
```
썸네일은 게임 화면을 캡처해 `images/` 폴더에 넣으세요 (16:10 비율 권장).

## 2. Cloudflare Pages 배포 (메인 홈페이지)
**방법 A: Git 저장소 연결 (추천: push하면 자동으로 다시 배포됨)**
1. 이 폴더를 GitHub 저장소에 push (예: `game-arcade`)
2. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git** → 저장소 선택
3. 빌드 설정
   - Framework preset: **None**
   - Build command: *(비워둠)*
   - Build output directory: `/`
4. Save and Deploy → `https://game-arcade-6ho.pages.dev` 주소가 생깁니다

**방법 B: 직접 업로드**
- 대시보드 → **Create → Pages → Upload assets** 에서 폴더 통째로 드래그
- 또는 터미널에서 `npx wrangler pages deploy . --project-name game-arcade`

## 3. Supabase 설정 (Google 로그인)
1. https://supabase.com 에서 프로젝트 생성
2. **Project Settings → API** 에서 `Project URL`, `anon public` 키를 `config.js`에 붙여넣기
3. **Google Cloud Console → API 및 서비스 → 사용자 인증 정보 → OAuth 클라이언트 ID(웹 애플리케이션)** 생성
   - 승인된 리디렉션 URI: `https://<프로젝트ID>.supabase.co/auth/v1/callback`
4. Supabase **Authentication → Providers → Google** 활성화 후 Client ID / Secret 입력
5. Supabase **Authentication → URL Configuration**
   - Site URL: `https://game-arcade-6ho.pages.dev`
   - Redirect URLs:
     - `https://game-arcade-6ho.pages.dev/**`
     - `https://*.game-arcade-6ho.pages.dev/**` (Cloudflare 미리보기 배포 주소용)
     - `http://localhost:5500/**` (로컬 테스트용)

## 참고
- 게스트 상태는 브라우저(localStorage)에 저장되어 다음 방문 시에도 유지됩니다. 로그아웃하면 초기화됩니다.
- 이 로그인은 **메인 페이지 입구**를 막는 방식입니다. 게임 주소(`xxx.pages.dev`)를 직접 입력하면
  로그인 없이도 열립니다 (정적 호스팅의 한계).
- `pages.dev`는 프로젝트마다 서로 다른 도메인이라서 메인 페이지의 로그인 세션이 게임 페이지로
  자동 공유되지 않습니다. 게임 쪽까지 막고 싶다면 메인과 게임들을 하나의 커스텀 도메인 아래
  (예: `arcade.내도메인.com/snake/`) 두거나, Cloudflare Access 같은 별도 방식이 필요합니다.
