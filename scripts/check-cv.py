#!/usr/bin/env python3
"""ATS readiness check for static/resume.pdf and static/cv.pdf.

Extracts the text layer the way an applicant tracking system does and checks
the things that most often break parsing:

  - page count (resume must be 1 page)
  - fonts: embedded, and not Type 3 (Type 3 text extracts with broken spacing)
  - contact details come out intact (email, LinkedIn, WhatsApp username)
  - standard section headings are present
  - work dates use a parseable "Mon YYYY – Present" / "Mon YYYY – Mon YYYY" form
  - no unusual characters in the extracted text

Usage:  npm run cv:check      (needs: python3 -m pip install pypdf)
"""

import re
import sys
from pathlib import Path

try:
    from pypdf import PdfReader
except ImportError:
    print("pypdf is not installed. Run: python3 -m pip install pypdf")
    sys.exit(2)

ROOT = Path(__file__).resolve().parent.parent

# Values the parser must find verbatim. Keep in sync with src/lib/content.js.
MUST_CONTAIN = [
    "Nurfatin Atikah Ahmad Subari",
    "atikahsubari@gmail.com",
    "linkedin.com/in/atikahsubari",
    "@atikahas",
]
HEADINGS = ["SUMMARY", "SKILLS", "WORK EXPERIENCE", "PROJECTS", "EDUCATION"]
MON = r"(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)"
DATE_RANGE = re.compile(rf"\b{MON} \d{{4}} – (?:Present|{MON} \d{{4}})\b")
ALLOWED_NON_ASCII = set("–’")  # en dash, curly apostrophe

DOCS = [("static/resume.pdf", 1), ("static/cv.pdf", 2)]


def fonts(reader):
    seen = {}
    for page in reader.pages:
        for ref in (page["/Resources"].get("/Font") or {}).values():
            f = ref.get_object()
            subtype = str(f.get("/Subtype"))
            name = str(f.get("/BaseFont", "(unnamed)"))
            desc = f.get("/FontDescriptor")
            if f.get("/DescendantFonts"):
                desc = f["/DescendantFonts"][0].get_object().get("/FontDescriptor")
            embedded = subtype == "/Type3" or bool(
                desc and any(k in desc.get_object() for k in ("/FontFile", "/FontFile2", "/FontFile3"))
            )
            seen[(name, subtype)] = embedded
    return seen


def check(path, max_pages):
    fails, warns = [], []
    reader = PdfReader(ROOT / path)
    text = "\n".join(p.extract_text() or "" for p in reader.pages)

    if len(reader.pages) > max_pages:
        fails.append(f"{len(reader.pages)} pages (limit {max_pages})")

    for (name, subtype), embedded in fonts(reader).items():
        if subtype == "/Type3":
            fails.append(f"Type 3 font in use ({name}): text may extract with broken spacing")
        elif not embedded:
            fails.append(f"font not embedded: {name}")

    for needle in MUST_CONTAIN:
        if needle not in text:
            fails.append(f"not extracted intact: {needle!r}")

    for h in HEADINGS:
        if not re.search(rf"^{re.escape(h)}$", text, re.M):
            fails.append(f"missing section heading: {h}")

    dates = DATE_RANGE.findall(text)
    if len(dates) < 2:
        fails.append(f"expected work date ranges like 'Sep 2021 – Present', found {len(dates)}")

    odd = sorted({c for c in text if ord(c) > 127 and c not in ALLOWED_NON_ASCII})
    if odd:
        warns.append("unusual characters: " + " ".join(f"{c!r}(U+{ord(c):04X})" for c in odd))

    title = (reader.metadata or {}).get("/Title", "")
    if "Nurfatin" not in str(title):
        warns.append(f"PDF title metadata does not include the name: {title!r}")

    return fails, warns, len(reader.pages)


def main():
    any_fail = False
    for path, max_pages in DOCS:
        if not (ROOT / path).exists():
            print(f"✗ {path}: missing (run npm run cv)")
            any_fail = True
            continue
        fails, warns, pages = check(path, max_pages)
        status = "✗" if fails else "✓"
        print(f"{status} {path} ({pages} page{'s' if pages > 1 else ''})")
        for f in fails:
            print(f"    FAIL  {f}")
        for w in warns:
            print(f"    warn  {w}")
        any_fail |= bool(fails)
    sys.exit(1 if any_fail else 0)


if __name__ == "__main__":
    main()
