#!/usr/bin/env bash
# 사이트를 완전한 정적 파일로 내보낸다 (out/).
#
# vinext 에는 정적 내보내기 모드가 없어서, 프로덕션 워커를 잠깐 띄운 뒤
# 렌더링된 HTML 을 받아 dist/client 와 합치는 방식으로 만든다.
# 이 사이트는 라우트가 "/" 하나뿐이고 서버 데이터가 없어서 이 방법으로 충분하다.
#
# 결과물 out/ 은 GitHub Pages, Netlify, Cloudflare Pages 등
# 정적 호스팅 어디에나 그대로 올릴 수 있다.
#
#     ./scripts/export-static.sh
#
# 사이트가 도메인 루트가 아니라 하위 경로에 놓이는 경우
# (예: GitHub Pages 프로젝트 저장소 → user.github.io/game-ui-portfolio/)
# BASE_PATH 를 주면 절대경로를 전부 그 아래로 옮긴다.
#
#     BASE_PATH=/game-ui-portfolio ./scripts/export-static.sh
set -euo pipefail

PORT="${PORT:-8788}"
OUT="out"
BASE_PATH="${BASE_PATH:-}"

cd "$(dirname "$0")/.."

echo "==> 빌드"
pnpm build

echo "==> 프로덕션 워커 기동 (포트 $PORT)"
npx wrangler dev --config dist/server/wrangler.json --port "$PORT" >/tmp/vinext-export.log 2>&1 &
WORKER_PID=$!
trap 'kill $WORKER_PID 2>/dev/null || true' EXIT

for _ in $(seq 1 60); do
  if curl -sf -o /dev/null -m 2 "http://localhost:$PORT/"; then break; fi
  sleep 1
done

if ! curl -sf -o /dev/null -m 5 "http://localhost:$PORT/"; then
  echo "워커가 뜨지 않았습니다. /tmp/vinext-export.log 를 확인하세요." >&2
  exit 1
fi

echo "==> 정적 파일 생성"
rm -rf "$OUT"
cp -R dist/client "$OUT"
# Cloudflare 전용 빌드 부산물은 정적 배포에 필요 없다
rm -rf "$OUT/.vite" "$OUT/.assetsignore"
curl -sf "http://localhost:$PORT/" -o "$OUT/index.html"
# 정적 호스팅에서 없는 경로로 들어와도 사이트가 뜨도록
cp "$OUT/index.html" "$OUT/404.html"
# GitHub Pages 의 Jekyll 이 _next/ 처럼 밑줄로 시작하는 폴더를 지우는 것을 막는다
touch "$OUT/.nojekyll"

if [ -n "$BASE_PATH" ]; then
  echo "==> 절대경로를 $BASE_PATH 아래로 이동"
  # HTML/JS/CSS 안에 박힌 절대경로에 접두사를 붙인다. 번들러가 문자열을
  # 백틱으로 바꾸기도 해서 따옴표 세 종류를 모두 본다.
  # sed 는 macOS/GNU 동작이 달라 perl 을 쓴다.
  find "$OUT" -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' \) -print0 |
    BASE_PATH="$BASE_PATH" xargs -0 perl -pi \
      -e 's{(["\x27`])/(_next/|library/|media/|og\.png|favicon\.svg)}{$1$ENV{BASE_PATH}/$2}g'

  # 검사도 치환과 같은 정규식 엔진(perl)으로 해야 한다. grep -E 는 \x27 을
  # hex 이스케이프로 읽지 않아 문자 클래스가 달라진다.
  leftover=$(find "$OUT" -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' \) -print0 |
    xargs -0 perl -ne '
      while (m{(["\x27`])/(_next/|library/|media/|og\.png|favicon\.svg)}g) {
        print "$ARGV: ", substr($_, $-[0], 60), "\n";
      }' | head -20)

  if [ -n "$leftover" ]; then
    echo "오류: 접두사가 붙지 않은 절대경로가 남았습니다." >&2
    echo "$leftover" >&2
    exit 1
  fi
fi

echo
echo "완료: $OUT/ ($(du -sh "$OUT" | cut -f1))"
echo "로컬 확인:  cd $OUT && python3 -m http.server 8899"
