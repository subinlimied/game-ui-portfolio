#!/usr/bin/env python3
"""캐주얼 타이틀 페이지를 기존 포트폴리오 PDF 에 끼워 넣는다.

기존 문서의 마지막 장은 '개인 프로젝트'라, 캐주얼 타이틀은 그 앞에 넣는다.
런칭 프로젝트 → 캐주얼 타이틀 → 개인 프로젝트 순서가 된다.

    python3 scripts/merge-pdf.py 기존.pdf 결과.pdf 추가1.pdf [추가2.pdf ...]

여러 장짜리 PDF 를 넘기면 그 안의 페이지 순서를 그대로 유지한다.
넣을 위치는 --before 로 바꿀 수 있다 (1부터 세는 쪽 번호).
원본 파일은 건드리지 않는다.
"""

from __future__ import annotations

import argparse
import os
import sys

import pymupdf


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("base")
    ap.add_argument("dst")
    ap.add_argument("additions", nargs="+")
    ap.add_argument(
        "--before",
        type=int,
        default=-1,
        help="이 쪽 앞에 끼워 넣는다 (1부터). 기본값 -1 은 마지막 장 바로 앞.",
    )
    args = ap.parse_args()

    for p in [args.base, *args.additions]:
        if not os.path.exists(p):
            print(f"파일이 없습니다: {p}", file=sys.stderr)
            return 1
    if os.path.abspath(args.base) == os.path.abspath(args.dst):
        print("입력과 출력이 같은 파일입니다.", file=sys.stderr)
        return 1

    base = pymupdf.open(args.base)
    base_pages = base.page_count
    at = base_pages - 1 if args.before < 0 else args.before - 1
    if not 0 <= at <= base_pages:
        print(f"끼워 넣을 위치가 범위를 벗어났습니다: {args.before}", file=sys.stderr)
        return 1

    print(f"기존 문서: {base_pages}쪽 ({os.path.getsize(args.base) / 1048576:.1f}MB)")

    added = 0
    for path in args.additions:
        doc = pymupdf.open(path)
        # insert_pdf 는 start_at 위치에 통째로 밀어 넣는다.
        base.insert_pdf(doc, start_at=at + added)
        w, h = doc[0].rect.width, doc[0].rect.height
        print(f"  + {os.path.basename(path)}  {doc.page_count}쪽  {w:.0f}x{h:.0f}pt")
        added += doc.page_count
        doc.close()

    base.save(args.dst, garbage=4, deflate=True, clean=True)

    out = pymupdf.open(args.dst)
    print(f"\n결과: {out.page_count}쪽 ({os.path.getsize(args.dst) / 1048576:.1f}MB)")
    for i, page in enumerate(out):
        mark = " ←추가" if at <= i < at + added else ""
        print(f"  p{i + 1:<2} {page.rect.width:.0f}x{page.rect.height:.0f}pt{mark}")

    if out.page_count != base_pages + added:
        print("쪽수가 맞지 않습니다.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
