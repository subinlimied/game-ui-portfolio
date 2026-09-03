#!/usr/bin/env python3
"""public/library, public/media 안의 모든 이미지 크기를 읽어 app/asset-size.ts 를 다시 만든다.

각 항목은 [가로, 세로, 애니메이션 여부]. 갤러리 타일을 원본 비율대로 그리고,
움직이는 캡처에 MOTION 배지를 붙이는 데 쓴다. 새 스크린샷을 추가하거나
교체한 뒤에 실행하면 된다.

    python3 scripts/gen-asset-size.py
"""

import json
import os

from PIL import Image

ROOT = "public"
SOURCES = ("library", "media")


def main() -> None:
    sizes: dict[str, tuple[int, int, bool]] = {}
    for base in SOURCES:
        for dirpath, _, files in os.walk(os.path.join(ROOT, base)):
            for name in files:
                if name.startswith("."):
                    continue
                path = os.path.join(dirpath, name)
                try:
                    with Image.open(path) as im:
                        width, height = im.size
                        animated = getattr(im, "n_frames", 1) > 1
                except Exception as error:  # noqa: BLE001 - 이미지가 아닌 파일은 건너뛴다
                    print(f"skip {path}: {error}")
                    continue
                sizes["/" + os.path.relpath(path, ROOT)] = (width, height, animated)

    lines = [
        "/** 갤러리 에셋의 [가로, 세로, 애니메이션 여부]. scripts/gen-asset-size.py 로 생성됨. */",
        "export const assetSize: Record<string, [number, number, boolean]> = {",
    ]
    for key in sorted(sizes):
        width, height, animated = sizes[key]
        flag = "true" if animated else "false"
        lines.append(f"  {json.dumps(key, ensure_ascii=False)}: [{width}, {height}, {flag}],")
    lines.append("};")
    lines.append("")

    with open("app/asset-size.ts", "w") as handle:
        handle.write("\n".join(lines))
    print(f"{len(sizes)} assets -> app/asset-size.ts")


if __name__ == "__main__":
    main()
