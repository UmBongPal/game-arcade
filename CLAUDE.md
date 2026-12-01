# CLAUDE.md — Game Arcade 작업 인수인계

이 파일은 다른 PC에서 Claude Code로 이어서 작업할 수 있도록, 지금까지의 대화와 결정 사항을 정리한 것입니다.
Claude Code는 저장소 루트의 `CLAUDE.md`를 자동으로 읽습니다.

## 프로젝트 한 줄 요약
Cloudflare Pages(`*.pages.dev`)에 올린 웹게임들을 카드(썸네일 + 설명)로 모아 보여주는 메인 홈페이지.
카드를 누르면 해당 게임 사이트로 이동하며, Supabase로 **Google 로그인** 또는 **게스트로 시작**해야 들어갈 수 있다.

## 주소
| 항목 | 값 |
|---|---|
| 메인 홈페이지 | https://game-arcade-6ho.pages.dev |
| GitHub 저장소 | https://github.com/UmBongPal/game-arcade (public, `main` 브랜치) |
| Cloudflare Pages 프로젝트 | `game-arcade` (GitHub 연결, push하면 자동 배포) |
| Supabase 프로젝트 | `game-arcade` (ref: `oinvfjmczuylwnupuqno`, 지역 ap-northeast-2) |

## 등록된 게임 (games.js)
| 게임 | 주소 | 비고 |
|---|---|---|
| 별빛 탄막기 | https://starlight-barrage-pages.pages.dev/ | 안내 문구(notice): "비영리이며 동방프로젝트를 참고로 하여 제작" |
| 반딧불 미로 | https://firefly-maze.pages.dev/ | |
| BLOCKFALL | https://cf-webgame-tetris.pages.dev/ | |
| Neon Pinball | https://neon-pinball-czk.pages.dev/ | |

썸네일은 각 게임 시작 화면을 캡처한 것으로 `images/`에 있다.

## 파일 구조
| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 뼈대, 상단바(로그인/로그아웃 버튼), 로그인 모달 |
| `style.css` | 디자인 (다크 테마, 카드 그리드, 모달, `.notice` 안내 박스) |
| `app.js` | 카드 렌더링, 검색, Supabase 로그인/게스트 처리 |
| `games.js` | **게임 목록** — 게임 추가/수정은 여기만 고치면 됨 |
| `config.js` | Supabase URL / anon 키, 사이트 제목 |
| `wrangler.toml` | Cloudflare Pages 출력 폴더를 루트(`.`)로 지정 |
| `images/` | 게임 썸네일 |

빌드 과정 없는 순수 정적 사이트(HTML/CSS/JS). supabase-js는 CDN(`@supabase/supabase-js@2.45.4`)으로 불러온다.

## games.js 항목 형식
```js
{
  title: "게임 이름",
  notice: "설명 위에 작게 표시할 안내 문구 (선택)",
  desc: "짧은 설명",
  url: "https://프로젝트.pages.dev/",
  image: "images/파일명.jpg",   // 비우면 emoji + 그라데이션 배경
  emoji: "🎮",
  tags: ["장르"],
},
```

## 로그인 동작 (app.js)
- 처음 접속 시 로그인 모달 표시. Google 로그인(Supabase OAuth) 또는 게스트(localStorage `arcade_guest`)
- 로그인 전 카드를 누르면 모달이 뜨고, 로그인 후 누른 게임으로 바로 이동 (`arcade_pending`)
- 로그아웃하면 맨 위로 스크롤 + 로그인 모달 다시 표시
- 로그아웃 상태에서는 우측 상단에 "로그인" 버튼이 보임 (모달을 X로 닫아도 다시 열 수 있게)
- `[hidden] { display: none !important; }` 로 hidden 속성이 CSS display보다 우선하도록 처리

## 외부 서비스 설정 상태 (완료됨)
- **Cloudflare**: 대시보드 출력 폴더가 `public`으로 남아 배포 실패했던 문제를 `wrangler.toml`(`pages_build_output_dir = "."`)로 해결
- **Supabase → Authentication → URL Configuration**
  - Site URL: `https://game-arcade-6ho.pages.dev`
  - Redirect URLs: `https://game-arcade-6ho.pages.dev/**`, `https://*.game-arcade-6ho.pages.dev/**`, `http://localhost:5500/**`
- **Supabase → Google Provider**: 사용자가 직접 Client ID / Secret 입력 완료
- **Google Cloud OAuth** 리디렉션 URI: `https://oinvfjmczuylwnupuqno.supabase.co/auth/v1/callback`
- **config.js의 anon 키**: 사용자가 GitHub에서 직접 넣음

## 주의 사항
- `config.js`의 anon 키는 GitHub에만 들어 있다. 로컬 사본으로 덮어쓰지 말고, 수정 전에 반드시 `git pull`로 최신본을 받을 것
- Google Client Secret, Supabase `service_role`/secret 키는 절대 저장소에 넣지 않는다 (public 저장소)
- 로그인은 메인 페이지 입구만 막는다. `pages.dev`는 프로젝트마다 도메인이 달라서 로그인 세션이 게임 쪽으로 공유되지 않으며, 게임 주소를 직접 입력하면 로그인 없이 열린다
- 배포 직후 브라우저 캐시 때문에 이전 화면이 보일 수 있음 → Ctrl+F5

## 다른 PC에서 이어서 작업하기
```powershell
git clone https://github.com/UmBongPal/game-arcade.git
cd game-arcade
claude
```
로컬 미리보기: `python -m http.server 5500` 후 http://localhost:5500 접속 (Redirect URL에 등록되어 있어 Google 로그인도 테스트 가능).
수정 후 `git add` → `git commit` → `git push` 하면 Cloudflare가 자동으로 다시 배포한다.

## 작업 기록
- 2026-12-01: 홈페이지 제작, GitHub 업로드, Cloudflare 배포 오류 수정, 실제 게임 3개 + 썸네일 등록,
  Supabase URL 설정, 로그아웃 시 로그인 모달 표시, 로그아웃 상태 로그인 버튼 추가,
  Neon Pinball 추가, 별빛 탄막기 안내 문구 추가 및 문구 수정
