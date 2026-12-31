#!/usr/bin/env python3
"""ATS validation for resume artifacts (PDF, DOCX, Markdown).

Usage (defaults match the project layout):
    python validate_ats.py
    python validate_ats.py --pdf path --docx path --md path --required "Kubernetes"

Exit code is non-zero when any FAIL result is reported.
"""

import argparse
import hashlib
import re
import sys
import xml.etree.ElementTree as ET
import zipfile
from collections import Counter
from pathlib import Path

DEFAULT_PDF = "docs/Sumit_Parakh_Resume.pdf"
DEFAULT_DOCX = "docs/Sumit_Parakh_Resume.docx"
DEFAULT_MD = "docs/Sumit_Parakh_Resume.md"
DEFAULT_PUBLIC_PDF = "public/resume.pdf"
DEFAULT_EVIDENCE = "docs/career-evidence-public.md"

EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
PHONE_RE = re.compile(r"\+\d[\d\s\-()]{7,}\d")
LINKEDIN_RE = re.compile(r"linkedin\.com/in/[A-Za-z0-9_-]+", re.I)
GITHUB_RE = re.compile(r"github\.com/[A-Za-z0-9_-]+", re.I)
MONTHS = "Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec"
DATE_RE = re.compile(
    rf"(?:{MONTHS})[a-z]*\.?\s+\d{{4}}\s*[–—-]\s*(?:Present|(?:{MONTHS})[a-z]*\.?\s+\d{{4}})",
    re.I,
)
LIGATURES = str.maketrans({"ﬀ": "ff", "ﬁ": "fi", "ﬂ": "fl", "ﬃ": "ffi", "ﬄ": "ffl"})

ALIASES = {
    "amazon web services": ["aws"],
    "model context protocol": ["mcp"],
    "llm evaluation": ["llm eval", "llm evals"],
    "mend": ["mend (sca/sast)", "mend (sca and sast)"],
    "atlassian forge and connect": ["atlassian forge/connect"],
    "c#": ["c#", "c sharp"],
    "next.js": ["next.js", "nextjs"],
}

STANDARD_SECTION_WORDS = {
    "summary",
    "profile",
    "experience",
    "employment",
    "work",
    "skills",
    "education",
    "certifications",
    "projects",
    "awards",
    "honors",
    "languages",
    "interests",
    "volunteer",
    "community",
    "publications",
    "contact",
}


class Report:
    def __init__(self):
        self.items = []

    def add(self, level, area, message):
        self.items.append((level, area, message))

    def count(self, level):
        return sum(1 for i in self.items if i[0] == level)

    def render(self):
        order = {"FAIL": 0, "WARN": 1, "PASS": 2, "INFO": 3}
        for level, area, message in sorted(self.items, key=lambda i: order[i[0]]):
            print(f"[{level:4}] {area}: {message}")
        print(
            "\nSummary: "
            f"{self.count('PASS')} passed, {self.count('WARN')} warnings, "
            f"{self.count('FAIL')} failures"
        )


def clean_ws(text):
    return re.sub(r"\s+", " ", text)


def dehyphenate(text):
    """Rejoin words/wraps split after an existing hyphen or slash."""
    return re.sub(r"(?<=\w)([-/])\s+", r"\1", text)


def normalize_pdf_text(text):
    return clean_ws(dehyphenate(text.translate(LIGATURES))).lower()


def normalize_docx_text(text):
    return clean_ws(text.translate(LIGATURES)).lower()


def normalize_md_text(text):
    return dehyphenate(clean_ws(text)).lower()


def strip_links(text):
    return re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)


def strip_inline_md(text):
    text = strip_links(text)
    text = re.sub(r"\*\*(.+?)\*\*", r"\1", text)
    return text.strip()


def parse_md(md_text):
    phrases = []
    blocks = []
    links = []
    headings = []
    role_headings = []
    bullet_count = 0
    heading_counts = Counter()

    for raw in md_text.splitlines():
        line = raw.strip()
        if not line:
            continue

        links.extend(re.findall(r"\[([^\]]+)\]\(([^)]+)\)", line))

        m = re.match(r"^(#{1,6})\s+(.*)$", line)
        if m:
            level = len(m.group(1))
            text = m.group(2).strip()
            heading_counts[level] += 1
            headings.append((level, text))
            if level == 3 and " - " in text:
                role_headings.append(text)
            phrase = strip_inline_md(text)
            if phrase:
                phrases.append(phrase)
            blocks.append(phrase)
            continue

        if line.startswith("- "):
            bullet_count += 1
            item = line[2:].strip()
            label = re.match(r"\*\*(.+?)\*\*\s*:?", item)
            if label:
                text = label.group(1).strip().rstrip(":").strip()
                if text:
                    phrases.append(text)
            blocks.append(strip_inline_md(item))
            continue

        blocks.append(strip_inline_md(line))

    def dedupe(values):
        seen, out = set(), []
        for value in values:
            if value not in seen:
                seen.add(value)
                out.append(value)
        return out

    return {
        "phrases": dedupe(phrases),
        "blocks": [b for b in dedupe(blocks) if b],
        "links": links,
        "headings": headings,
        "role_headings": role_headings,
        "bullet_count": bullet_count,
        "heading_counts": heading_counts,
    }


def sha256(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def check_blocks_present(text, normalizer, blocks, area, report):
    haystack = normalizer(text)
    missing = [b for b in blocks if normalizer(b) not in haystack]
    if missing:
        sample = "; ".join(repr(m[:60]) for m in missing[:3])
        report.add(
            "FAIL",
            area,
            f"{len(missing)} markdown block(s) missing or out of sync: {sample}",
        )
    else:
        report.add("PASS", area, f"all {len(blocks)} markdown blocks are present")


def check_phrases_present(text, phrases, normalizer, area, report, required=()):
    """Check heading/label phrases stay intact on one line."""
    raw = text.translate(LIGATURES)
    collapsed = normalizer(text)
    missing = []
    split_across_lines = []
    for phrase in phrases:
        if phrase in raw:
            continue
        if normalizer(phrase) in collapsed:
            split_across_lines.append(phrase)
        else:
            missing.append(phrase)
    if missing:
        report.add(
            "FAIL",
            area,
            f"{len(missing)} phrase(s) not found in extracted text: "
            + ", ".join(repr(m) for m in missing[:5]),
        )
    elif split_across_lines:
        report.add(
            "WARN",
            area,
            f"{len(split_across_lines)} phrase(s) wrapped/split across lines: "
            + ", ".join(repr(m) for m in split_across_lines[:5]),
        )
    else:
        report.add("PASS", area, f"all {len(phrases)} heading/label phrases are intact")

    for phrase in required:
        if phrase not in raw:
            report.add("FAIL", area, f"required phrase missing: {phrase!r}")


def check_contact(text, area, report):
    missing = []
    email = EMAIL_RE.search(text)
    if not email:
        missing.append("email")
    phone = PHONE_RE.search(text)
    if not phone:
        missing.append("phone")
    linkedin = LINKEDIN_RE.search(text)
    if not linkedin:
        missing.append("LinkedIn")
    github = GITHUB_RE.search(text)
    if not github:
        missing.append("GitHub")

    if missing:
        report.add("FAIL", area, "contact fields missing from extracted text: " + ", ".join(missing))
    else:
        report.add(
            "PASS",
            area,
            f"contact fields extract (email, phone, LinkedIn, GitHub)",
        )


def check_pdf(pdf_path, md_data, required, report):
    path = Path(pdf_path)
    if not path.exists():
        report.add("FAIL", "PDF", f"file not found: {path}")
        return

    raw = path.read_bytes()
    area = "PDF"

    try:
        from pdfminer.high_level import extract_text
        from pypdf import PdfReader
    except ImportError:
        report.add(
            "FAIL",
            area,
            "missing dependencies; install pypdf, pdfminer.six and python-docx from requirements.txt",
        )
        return

    try:
        reader = PdfReader(str(path))
        pages = len(reader.pages)
    except Exception as exc:  # pragma: no cover - malformed file
        report.add("FAIL", area, f"cannot open PDF: {exc}")
        return

    page_count = len(reader.pages)
    if page_count > 2:
        report.add("WARN", area, f"{page_count} pages (target is 2)")
    elif page_count < 1:
        report.add("FAIL", area, "PDF has no pages")
    else:
        report.add("PASS", area, f"{page_count} page(s)")

    images = len(re.findall(rb"/Subtype\s*/Image", raw))
    if images:
        report.add("FAIL", area, f"{images} embedded image(s); text resumes should avoid images")
    else:
        report.add("PASS", area, "no embedded images")

    font_files = len(re.findall(rb"/FontFile[0-9]?", raw))
    if font_files:
        report.add("PASS", area, f"{font_files} embedded font file(s)")
    else:
        report.add("WARN", area, "no embedded font files found")

    title = (reader.metadata or {}).get("/Title")
    if title:
        report.add("PASS", area, f"PDF title set: {title!r}")
    else:
        report.add("WARN", area, "PDF has no Title metadata")

    uris = []
    for page in reader.pages:
        for annot in page.get("/Annots", []) or []:
            obj = annot.get_object()
            uri = (obj.get("/A") or {}).get("/URI")
            if uri:
                uris.append(str(uri))
    if not uris:
        uris = [m.decode("latin-1") for m in re.findall(rb"/URI\s*\(([^)]*)\)", raw)]
    if len(uris) >= 4:
        report.add("PASS", area, f"{len(uris)} clickable link annotation(s): {', '.join(uris)}")
    else:
        report.add("WARN", area, f"only {len(uris)} clickable link annotation(s); expected contact links")

    text = ""
    try:
        text = extract_text(str(path)) or ""
    except Exception as exc:  # pragma: no cover
        report.add("FAIL", area, f"pdfminer extraction failed: {exc}")
    if len(text.strip()) < 500:
        report.add("FAIL", area, f"extracted text is too short ({len(text)} chars)")
        return
    report.add("PASS", area, f"extracted text: {len(text)} characters")

    lines = [l.strip() for l in text.splitlines() if l.strip()]
    single = [l for l in lines if re.fullmatch(r"[A-Za-z][A-Za-z0-9+#./-]*", l)]
    if len(single) > 10 or (lines and len(single) / len(lines) > 0.15):
        report.add(
            "FAIL",
            area,
            f"{len(single)}/{len(lines)} extracted lines are single words — likely word-by-word "
            "text extraction (check font/weight; use Arial + font-weight: bold)",
        )
    else:
        report.add("PASS", area, f"single-word line check ok ({len(single)}/{len(lines)})")

    check_contact(text, area, report)
    check_phrases_present(text, md_data["phrases"], normalize_pdf_text, area, report, required)
    check_blocks_present(text, normalize_pdf_text, md_data["blocks"], area, report)


def check_docx(docx_path, md_data, required, report):
    path = Path(docx_path)
    if not path.exists():
        report.add("FAIL", "DOCX", f"file not found: {path}")
        return

    area = "DOCX"
    try:
        from docx import Document
    except ImportError:
        report.add(
            "FAIL",
            area,
            "python-docx not installed; install requirements.txt",
        )
        return

    try:
        doc = Document(str(path))
    except Exception as exc:  # pragma: no cover
        report.add("FAIL", area, f"cannot open DOCX: {exc}")
        return

    style_counts = Counter(p.style.name for p in doc.paragraphs)
    style_text = ", ".join(f"{k}={v}" for k, v in sorted(style_counts.items()))
    report.add("INFO", area, f"paragraph styles: {style_text}")

    if style_counts.get("Title", 0) >= 1:
        report.add("PASS", area, "Title style present")
    else:
        report.add("WARN", area, "no Title style paragraph")

    expected = {
        "Heading 1": max(md_data["heading_counts"].get(2, 0), 1),
        "Heading 2": md_data["heading_counts"].get(3, 0),
        "List Bullet": md_data["bullet_count"],
    }
    for style, want in expected.items():
        have = style_counts.get(style, 0)
        if style == "Heading 2" and want == 0:
            continue
        if have == 0:
            report.add("FAIL", area, f"no {style} paragraphs found")
        elif have != want:
            report.add("WARN", area, f"{style} count {have} differs from markdown expectation {want}")
        else:
            report.add("PASS", area, f"{style} count matches markdown ({have})")

    tables = len(doc.tables)
    if tables:
        report.add("FAIL", area, f"{tables} table(s); ATS tables are risky")
    else:
        report.add("PASS", area, "no tables")

    with zipfile.ZipFile(str(path)) as zf:
        xml = zf.read("word/document.xml").decode("utf-8", "ignore")
        rels = ""
        if "word/_rels/document.xml.rels" in zf.namelist():
            rels = zf.read("word/_rels/document.xml.rels").decode("utf-8", "ignore")

    drawings = xml.count("<w:drawing>")
    textboxes = xml.count("txbxContent")
    if drawings or textboxes:
        report.add(
            "WARN",
            area,
            f"contains drawings={drawings}, textboxes={textboxes} (ATS may skip content)",
        )
    else:
        report.add("PASS", area, "no drawings or text boxes")

    header_text = ""
    footer_text = ""
    for section in doc.sections:
        header_text += " ".join(p.text for p in section.header.paragraphs)
        footer_text += " ".join(p.text for p in section.footer.paragraphs)
    if header_text.strip() or footer_text.strip():
        report.add("WARN", area, "non-empty header/footer text found (ATS may ignore it)")
    else:
        report.add("PASS", area, "headers and footers are empty")

    targets = []
    if rels:
        try:
            root = ET.fromstring(rels)
            targets = [
                rel.get("Target", "")
                for rel in root
                if rel.get("TargetMode") == "External"
            ]
        except ET.ParseError:
            targets = re.findall(
                r'Target="([^"]+)"[^>]*TargetMode="External"', rels
            )
    hyperlink_count = xml.count("<w:hyperlink")
    if targets:
        report.add(
            "PASS",
            area,
            f"{hyperlink_count} hyperlink(s), {len(targets)} external relationship(s)",
        )
    else:
        report.add("WARN", area, f"no external hyperlink relationships (hyperlinks={hyperlink_count})")

    text = "\n".join(p.text for p in doc.paragraphs)
    check_contact(text, area, report)
    check_phrases_present(text, md_data["phrases"], normalize_docx_text, area, report, required)
    check_blocks_present(text, normalize_docx_text, md_data["blocks"], area, report)

    # Date coverage for each role (Heading 2).
    role_count = style_counts.get("Heading 2", 0)
    dates = DATE_RE.findall(text)
    if role_count and len(dates) < role_count:
        report.add(
            "WARN",
            area,
            f"found {len(dates)} date range(s) for {role_count} role headings",
        )
    else:
        report.add("PASS", area, f"date ranges found for roles ({len(dates)})")

    # Section heading mapping.
    h1_names = [
        p.text.strip()
        for p in doc.paragraphs
        if p.style.name == "Heading 1" and p.text.strip()
    ]
    nonstandard = []
    for name in h1_names:
        words = re.sub(r"[^a-z ]", " ", name.lower()).split()
        if not any(w in STANDARD_SECTION_WORDS for w in words):
            nonstandard.append(name)
    if nonstandard:
        report.add(
            "INFO",
            area,
            "non-standard ATS section heading(s): " + ", ".join(nonstandard),
        )
    else:
        report.add("PASS", area, "section headings look ATS-standard")


def check_md(md_path, md_data, md_text, report):
    path = Path(md_path)
    if not path.exists():
        report.add("FAIL", "Markdown", f"file not found: {path}")
        return
    area = "Markdown"

    link_targets = [url for _, url in md_data["links"]]
    joined = " ".join(link_targets).lower()
    missing_schemes = [
        name
        for name, needles in (
            ("tel", ("tel:",)),
            ("mailto", ("mailto:",)),
            ("linkedin", ("linkedin.com",)),
            ("github", ("github.com",)),
        )
        if not any(n in joined for n in needles)
    ]
    if missing_schemes:
        report.add(
            "WARN",
            area,
            "contact hyperlinks missing in markdown: " + ", ".join(missing_schemes),
        )
    else:
        report.add("PASS", area, "contact links are present in markdown")

    if md_data["role_headings"]:
        report.add(
            "WARN",
            area,
            "role heading(s) contain ' - ' (title parsing risk): "
            + ", ".join(md_data["role_headings"]),
        )

    # Certification headings should have certification entries.
    certification_warning = False
    current_section = None
    section_lines = {}

    for line in md_text.splitlines():
        s = line.strip()
        if s.startswith("## "):
            current_section = s[3:].strip()
            section_lines.setdefault(current_section, [])
        elif current_section:
            section_lines[current_section].append(s)

    for name, lines in section_lines.items():
        if "certif" in name.lower():
            body = " ".join(lines).lower()
            has_entry = any(
                token in body
                for token in ("certified", "certificate", "certification", "license")
            )
            if not has_entry:
                certification_warning = True
                report.add(
                    "WARN",
                    area,
                    f"heading {name!r} mentions certifications but no certification entries were found",
                )
    if not certification_warning and any("certif" in h[1].lower() for h in md_data["headings"]):
        report.add("PASS", area, "certification headings have entries")


def split_top_level_commas(text):
    parts, buf, depth = [], [], 0
    for char in text:
        if char == "(":
            depth += 1
        elif char == ")":
            depth = max(0, depth - 1)
        if char == "," and depth == 0:
            parts.append("".join(buf))
            buf = []
        else:
            buf.append(char)
    parts.append("".join(buf))
    return parts


def parse_evidence_skills(evidence_text):
    match = re.search(r"^##\s+Skills\s*$(.*?)(?=^##\s+|\Z)", evidence_text, re.M | re.S)
    if not match:
        return None
    items = []
    for line in match.group(1).splitlines():
        m = re.match(r"^\s*-\s+\*\*.+?\*\*\s*:?\s*(.*)$", line)
        if not m:
            continue
        raw = m.group(1).strip()
        for part in split_top_level_commas(raw):
            part = part.strip().rstrip(".").strip()
            if not part:
                continue
            base = re.sub(r"\s*\([^)]*\)", "", part).strip()
            if base:
                items.append(base)
    return items


def keyword_form_missing(term, resume_norm):
    term_norm = clean_ws(term.lower()).strip()
    if not term_norm:
        return False
    if term_norm in resume_norm:
        return False
    for alias in ALIASES.get(term_norm, []):
        if alias in resume_norm:
            return False
    return True


def check_keyword_coverage(resume_text, evidence_path, report):
    path = Path(evidence_path)
    if not path.exists():
        report.add("INFO", "Keywords", f"evidence file not found: {path}")
        return
    items = parse_evidence_skills(path.read_text(encoding="utf-8"))
    if items is None:
        report.add("WARN", "Keywords", "no '## Skills' section found in evidence file")
        return

    resume_norm = normalize_pdf_text(resume_text)
    missing = []
    present = 0
    for item in items:
        if " and " in item:
            parts = [p.strip() for p in item.split(" and ") if p.strip()]
            missing_parts = [p for p in parts if keyword_form_missing(p, resume_norm)]
            if not missing_parts:
                present += 1
            else:
                missing.append(" and ".join(missing_parts))
            continue
        if keyword_form_missing(item, resume_norm):
            missing.append(item)
        else:
            present += 1

    total = present + len(missing)
    if missing:
        report.add(
            "WARN",
            "Keywords",
            f"{present}/{total} evidence skill terms found; missing: " + ", ".join(missing),
        )
    else:
        report.add("PASS", "Keywords", f"all {total} evidence skill terms found")


def main():
    parser = argparse.ArgumentParser(description="ATS validation for resume files")
    parser.add_argument("--pdf", default=DEFAULT_PDF)
    parser.add_argument("--docx", default=DEFAULT_DOCX)
    parser.add_argument("--md", default=DEFAULT_MD)
    parser.add_argument("--public-pdf", default=DEFAULT_PUBLIC_PDF)
    parser.add_argument("--skip-public", action="store_true")
    parser.add_argument("--evidence", default=DEFAULT_EVIDENCE)
    parser.add_argument("--required", action="append", default=[], help="extra phrase required in PDF and DOCX")
    args = parser.parse_args()

    report = Report()

    md_path = Path(args.md)
    if not md_path.exists():
        report.add("FAIL", "Markdown", f"file not found: {md_path}")
        report.render()
        return 1

    md_text = md_path.read_text(encoding="utf-8")
    md_data = parse_md(md_text)

    if not args.skip_public:
        public = Path(args.public_pdf)
        docpdf = Path(args.pdf)
        if public.exists() and docpdf.exists():
            if sha256(public) == sha256(docpdf):
                report.add("PASS", "Files", "docs PDF and public/resume.pdf are identical")
            else:
                report.add("FAIL", "Files", "docs PDF and public/resume.pdf differ")
        elif not public.exists():
            report.add("WARN", "Files", f"public PDF not found: {public}")

    check_pdf(args.pdf, md_data, args.required, report)
    check_docx(args.docx, md_data, args.required, report)
    check_md(args.md, md_data, md_text, report)

    pdf_text = ""
    try:
        from pdfminer.high_level import extract_text

        if Path(args.pdf).exists():
            pdf_text = extract_text(args.pdf) or ""
    except ImportError:
        pass
    if pdf_text:
        check_keyword_coverage(pdf_text, args.evidence, report)

    report.render()
    return 1 if report.count("FAIL") else 0


if __name__ == "__main__":
    sys.exit(main())
