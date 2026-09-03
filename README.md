# Game UI/UX Portfolio — 임수빈

모바일 게임 UI/UX 아티스트 임수빈의 포트폴리오 웹사이트입니다. 한국어 / 영어 토글을 지원합니다.

- 런칭 프로젝트 4종 (Bounty Pang, Mushroom Hero, MergeShop Tycoon, Deathcrow)
- 캐주얼 타이틀 7종 (Die Tomato, Color Flip, Block Clash, Hamster Loop, Gear Truck, Color Block Away, Block Miner)
- 개인 프로젝트 · 게임잼 작업물
- UI 캡처 총 129컷

## 개발

```bash
pnpm install
pnpm dev
```

`http://localhost:3000` 에서 열립니다.

```bash
pnpm build   # dist/ 로 프로덕션 빌드
pnpm start   # 빌드 결과를 wrangler 로 로컬 실행
pnpm lint
pnpm format
```

Node 22 이상이 필요합니다. 스택은 vinext(Next.js 호환 Vite) + React 19 + Tailwind v4이며, Cloudflare Workers 로 배포되도록 구성돼 있습니다.

## 구조

| 경로 | 설명 |
| --- | --- |
| `app/page.tsx` | 페이지 전체 (헤더 · 히어로 · Work · Motion · Personal · Approach · About) |
| `app/projects.ts` | 프로젝트 데이터. 프로젝트를 추가·수정하려면 여기만 고치면 됩니다 |
| `app/copy.ts` | 한국어 / 영어 UI 문구 |
| `app/asset-size.ts` | **생성 파일.** 각 이미지의 [가로, 세로, 애니메이션 여부] |
| `app/globals.css` | 전체 스타일 |
| `public/library/<project-id>/` | 프로젝트별 갤러리 이미지 |
| `public/media/` | 프로젝트 카드 커버 이미지 |

## 이미지 추가하기

이미지는 모두 WebP로 관리합니다. GIF는 애니메이션 WebP로 변환되며, 갤러리 타일은
`app/asset-size.ts` 에 기록된 원본 비율대로 그려집니다. 가로가 긴 이미지(비율 1.15 초과)는
자동으로 갤러리 한 행을 모두 차지합니다.

새 스크린샷을 넣은 뒤에는 반드시 아래 순서로 실행하세요.

```bash
python3 scripts/to-webp.py        # public/ 안의 png·jpg·gif 를 webp 로 변환하고 원본 삭제
python3 scripts/gen-asset-size.py # app/asset-size.ts 재생성
```

그 다음 `app/projects.ts` 의 해당 프로젝트 `gallery` 배열에
`['파일명.webp', '한국어 캡션', 'English caption']` 형태로 항목을 추가합니다.

두 스크립트는 Pillow가 필요하고, GIF 변환에는 `gif2webp`(`brew install webp`)가 필요합니다.

```bash
python3 -m pip install pillow
```

## 원본 자료

- `임수빈_게임UIUX포트폴리오.pdf` — 런칭 프로젝트 4종의 원본 포트폴리오. 사이트의
  `bounty-pang` · `mushroom-hero` · `mergeshop-tycoon` · `deathcrow` 이미지는 이 PDF에서
  섹션 단위로 잘라낸 것입니다. 용량이 커서 git에는 올리지 않습니다.
- `~/Desktop/스크린샷/` — 캐주얼 타이틀 7종의 원본 스크린샷.

## 배포

둘 다 무료이고, 둘 다 git 푸시로 자동 배포됩니다.

### GitHub Pages (설정 완료)

`.github/workflows/deploy.yml` 이 들어 있습니다. GitHub 에 **public** 저장소로 올린 뒤
**Settings → Pages → Build and deployment → Source** 를 `GitHub Actions` 로 바꾸면,
이후 `main` 에 푸시할 때마다 자동 배포됩니다.

워크플로가 저장소 이름을 보고 경로를 알아서 맞춥니다.
`<사용자명>.github.io` 저장소면 도메인 루트에, 그 외에는 `/<저장소명>` 아래에 놓입니다.

### Cloudflare Workers

이 프로젝트는 원래 Cloudflare Workers 용으로 빌드됩니다. 정적 파일 요청은
무료 플랜에서 요청 수·대역폭 제한이 없어서, 이미지가 많은 이 사이트에는 조건이 가장 좋습니다.

```bash
npx wrangler login
pnpm build
npx wrangler deploy --config dist/server/wrangler.json
```

대시보드에서 저장소를 연결하면(Workers Builds) 푸시할 때마다 자동 배포됩니다.

### 정적 파일로 직접 내보내기

vinext 에는 정적 내보내기 모드가 없어서, 프로덕션 워커를 잠깐 띄우고 렌더링된 HTML 을
받아 `dist/client` 와 합치는 방식으로 만듭니다. 라우트가 `/` 하나뿐이라 이 방법으로 충분합니다.

```bash
pnpm export                                  # out/ 생성 (도메인 루트용)
BASE_PATH=/저장소명 ./scripts/export-static.sh # 하위 경로에 올릴 때
cd out && python3 -m http.server 8899        # 로컬에서 확인
```

`out/` 은 Netlify, Cloudflare Pages 등 어떤 정적 호스팅에도 그대로 올릴 수 있습니다.
다만 Netlify 무료 플랜은 월 대역폭이 약 15GB 수준이라 이미지가 많은 이 사이트에는 빠듯하고,
Vercel Hobby 는 상업적 사용을 금지하고 있어 유료 작업을 수주하는 용도라면 애매합니다.

## 남은 작업

- 캐주얼 타이틀 7종의 참여 기간 · 역할 정보. `app/projects.ts` 의 각 프로젝트에
  `period` / `role` 필드를 추가하면 카드와 상세 모달에 자동으로 표시됩니다.
