#!/usr/bin/env python3
"""public/library, public/media 의 이미지를 WebP로 변환하고 원본을 지운다.

GIF는 애니메이션 WebP로, PNG/JPG는 정지 WebP로 바꾼다. 원본 스크린샷은
~/Desktop/스크린샷 과 PDF 에 그대로 남아 있으므로 public/ 안에서는 배포용
포맷만 유지한다. 변환 후에는 scripts/gen-asset-size.py 를 다시 돌려야 한다.

    python3 scripts/to-webp.py
"""

import os
import subprocess
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

ROOT = "public"
SOURCES = ("library", "media")
GIF_ARGS = ["-lossy", "-q", "66", "-m", "2"]
STILL_QUALITY = 82


def convert(path: str) -> tuple[int, int] | None:
    stem, ext = os.path.splitext(path)
    ext = ext.lower()
    target = stem + ".webp"
    before = os.path.getsize(path)

    if ext == ".gif":
        # 애니메이션은 gif2webp 로 프레임을 그대로 옮긴다.
        result = subprocess.run(["gif2webp", *GIF_ARGS, path, "-o", target], capture_output=True, text=True)
        if result.returncode != 0 or not os.path.exists(target):
            print(f"FAILED {path}\n{result.stderr.strip()}")
            return None
    elif ext in (".png", ".jpg", ".jpeg"):
        try:
            with Image.open(path) as im:
                im.convert("RGB").save(target, "WEBP", quality=STILL_QUALITY, method=4)
        except Exception as error:  # noqa: BLE001
            print(f"FAILED {path}: {error}")
            return None
    else:
        return None

    after = os.path.getsize(target)
    os.remove(path)
    return before, after


def main() -> None:
    targets = []
    for base in SOURCES:
        for dirpath, _, files in os.walk(os.path.join(ROOT, base)):
            for name in sorted(files):
                if not name.startswith("."):
                    targets.append(os.path.join(dirpath, name))

    # gif2webp 는 파일 하나당 싱글 스레드라, 파일 단위로 병렬 처리하는 편이 훨씬 빠르다.
    workers = max(4, (os.cpu_count() or 4))
    with ThreadPoolExecutor(max_workers=workers) as pool:
        results = [r for r in pool.map(convert, targets) if r is not None]

    mb = 1024 * 1024
    before = sum(r[0] for r in results)
    after = sum(r[1] for r in results)
    print(f"{len(results)} files: {before / mb:.1f}MB -> {after / mb:.1f}MB")


if __name__ == "__main__":
    main()
