#!/usr/bin/env python3
"""포트폴리오 PDF 를 배포용으로 정리한다.

원본은 Illustrator 에서 "PDF 호환 파일 만들기"로 저장돼 있어서, 편집용
원본(%AI24_ZStandard_Data)이 64KB 조각 1700여 개, 약 102MB 들어 있다.
보는 데는 전혀 쓰이지 않으므로 통째로 걷어낸다. 화면은 그대로다.

이미지는 해상도를 그대로 두고 인코딩만 다시 한다. 픽셀 크기를 줄이지
않으므로 확대해도 원본과 같은 선명도를 유지한다.

    python3 scripts/clean-pdf.py 입력.pdf 출력.pdf [--quality 88]

원본 파일은 건드리지 않는다.
"""

from __future__ import annotations

import argparse
import os
import re
import sys

import pymupdf

# 표지의 "2025". 텍스트가 아니라 벡터 아웃라인이라 검색으로는 찾을 수 없어,
# 콘텐츠 스트림에서 해당 글자 그룹을 그리는 q...Q 블록을 직접 걷어낸다.
COVER_YEAR_MARKER = "q 1 0 0 1 991.4545 975.3892 cm"
COVER_YEAR_BOX = (900, 84, 1016, 130)  # 페이지 좌표 (x0, y0, x1, y1)


def find_block(stream: str, start: int) -> int | None:
    """start 의 q 에 대응하는 Q 의 끝 위치. 중첩을 센다."""
    depth = 0
    for m in re.finditer(r"(?<![A-Za-z])([qQ])(?=[\s])", stream[start:]):
        if m.group(1) == "q":
            depth += 1
        else:
            depth -= 1
            if depth == 0:
                return start + m.end()
    return None


def drop_cover_year(doc: pymupdf.Document) -> bool:
    """표지의 연도 표기를 제거한다. 지웠으면 True."""
    page = doc[0]
    xref = page.get_contents()[0]
    stream = doc.xref_stream(xref).decode("latin-1")

    start = stream.find(COVER_YEAR_MARKER)
    if start < 0:
        return False
    end = find_block(stream, start)
    if end is None:
        return False

    doc.update_stream(xref, (stream[:start] + stream[end:]).encode("latin-1"))
    return True


def drop_illustrator_data(doc: pymupdf.Document) -> int:
    """페이지에 붙은 Illustrator 편집 데이터를 떼어낸다. 떼어낸 페이지 수."""
    n = 0
    for page in doc:
        if doc.xref_get_key(page.xref, "PieceInfo")[0] != "null":
            doc.xref_set_key(page.xref, "PieceInfo", "null")
            n += 1
    return n


def render(doc: pymupdf.Document, index: int, dpi: int = 100) -> pymupdf.Pixmap:
    return doc[index].get_pixmap(dpi=dpi)


def mean_diff(a: pymupdf.Pixmap, b: pymupdf.Pixmap) -> float | None:
    """두 렌더의 평균 픽셀 차이(0~255). 크기가 다르면 None."""
    if (a.width, a.height, a.n) != (b.width, b.height, b.n):
        return None
    sa, sb = a.samples, b.samples
    step = max(1, len(sa) // 400_000)
    idx = range(0, len(sa), step)
    return sum(abs(sa[i] - sb[i]) for i in idx) / len(idx)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--quality", type=int, default=88)
    args = ap.parse_args()

    if os.path.abspath(args.src) == os.path.abspath(args.dst):
        print("입력과 출력이 같은 파일입니다.", file=sys.stderr)
        return 1

    before = os.path.getsize(args.src)
    doc = pymupdf.open(args.src)

    # 이미지를 다시 인코딩하기 전의 모습을 기억해 두었다가 나중에 대조한다.
    baseline = [render(doc, i) for i in range(doc.page_count)]

    print(f"입력: {before / 1048576:.1f}MB, {doc.page_count}쪽")

    if drop_cover_year(doc):
        print("  표지 연도 표기 제거")
    else:
        print("  표지 연도 표기를 찾지 못했습니다. 건너뜁니다.", file=sys.stderr)

    pages = drop_illustrator_data(doc)
    print(f"  Illustrator 편집 데이터 제거: {pages}쪽")

    # dpi_target 을 두지 않아 픽셀 크기는 그대로다. 인코딩만 바뀐다.
    doc.rewrite_images(quality=args.quality, lossy=True, lossless=True)
    print(f"  이미지 재인코딩 (품질 {args.quality}, 해상도 유지)")

    doc.subset_fonts()
    doc.save(args.dst, garbage=4, deflate=True, clean=True)

    # 결과가 원본과 같은 그림인지 확인한다. JPEG 로 다시 인코딩하므로 픽셀이
    # 완전히 같지는 않다. 평균 차이가 눈에 띄지 않는 수준인지를 본다.
    out = pymupdf.open(args.dst)
    after = os.path.getsize(args.dst)
    print(
        f"출력: {after / 1048576:.1f}MB "
        f"({(1 - after / before) * 100:.0f}% 감소, "
        f"{before / 1048576:.0f}→{after / 1048576:.0f}MB)"
    )

    ok = True
    for i in range(out.page_count):
        diff = mean_diff(baseline[i], render(out, i))
        if diff is None:
            print(f"  p{i + 1}: 페이지 크기가 달라졌습니다.", file=sys.stderr)
            ok = False
            continue
        # 표지는 연도를 지웠으니 달라지는 것이 정상이다.
        limit = 6.0 if i == 0 else 2.0
        mark = "OK" if diff <= limit else "확인 필요"
        if diff > limit:
            ok = False
        print(f"  p{i + 1}: 평균 픽셀 차이 {diff:.2f}/255  {mark}")

    # 해상도를 줄이지 않았는지 확인한다.
    def sizes(doc):
        return sorted(
            (doc.extract_image(im[0])["width"], doc.extract_image(im[0])["height"])
            for page in doc
            for im in page.get_images(full=True)
        )

    src_sizes, out_sizes = sizes(pymupdf.open(args.src)), sizes(out)
    shrunk = [s for s in out_sizes if s not in src_sizes]
    print(f"  이미지 {len(src_sizes)}개 → {len(out_sizes)}개 (중복 정리)")
    print(f"  픽셀 크기가 줄어든 이미지: {len(shrunk)}개")
    if shrunk:
        ok = False

    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
