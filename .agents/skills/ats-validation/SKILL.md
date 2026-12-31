---
name: ats-validation
description: Validate a resume for Applicant Tracking System parsing and keyword coverage. Use when asked to run ATS validation, ATS check, parse test, resume validation, or whether a resume will pass ATS. Checks PDF text extraction, DOCX structure and styles, hyperlinks, contact fields, dates, sections and keyword gaps against the career evidence.
argument-hint: "[--pdf path] [--docx path] [--md path]"
---

# ATS Validation

Read-only validation of this repo's resume artifacts. Do not edit resume content during
validation; if the user asks for fixes, change `docs/Sumit_Parakh_Resume.md` first and re-export
the PDF and DOCX, then re-run this skill.

## Default artifacts

| Artifact | Path |
|---|---|
| Source of truth | `docs/Sumit_Parakh_Resume.md` |
| Upload PDF | `docs/Sumit_Parakh_Resume.pdf` |
| Served PDF (must match upload PDF) | `public/resume.pdf` |
| Word format | `docs/Sumit_Parakh_Resume.docx` |
| Keyword baseline | `docs/career-evidence-public.md` |

## Steps

1. **Install the validator dependencies** (once per session; use a scratch venv, not the repo):

   ```bash
   SCRATCH="${COMMANDCODE_SCRATCHPAD:-$(mktemp -d)}"
   python3 -m venv "$SCRATCH/ats-venv"
   "$SCRATCH/ats-venv/bin/pip" install -q \
     -r .agents/skills/ats-validation/scripts/requirements.txt
   ```

2. **Run the mechanical validator** with the default paths (override `--pdf`, `--docx`, `--md`,
   `--public-pdf`, `--evidence` for other files; add `--required "phrase"` for JD-specific
   phrases; `--skip-public` if there is no served mirror):

   ```bash
   "$SCRATCH/ats-venv/bin/python" \
     .agents/skills/ats-validation/scripts/validate_ats.py
   ```

   The script checks:
   - `docs` and `public` PDFs are byte-identical
   - Every markdown block, heading and bold bullet label appears intact in the PDF and DOCX
   - PDF page count, images, embedded fonts, link annotations, metadata, and single-word-line
     extraction artifacts
   - DOCX `Title` / `Heading 1` / `Heading 2` / `List Bullet` styles, tables, drawings, text boxes,
     headers/footers, and external hyperlink relationships
   - Email, phone, LinkedIn and GitHub are extractable from both formats
   - Date ranges are present for every role heading
   - Contact markdown links exist in the source
   - Role headings with ` - ` and headings mentioning certifications without certification entries
   - Keyword coverage against the `## Skills` section of `docs/career-evidence-public.md`

   Exit code is non-zero only for `FAIL` results. Treat `WARN` results as review items and `INFO`
   as context.

3. **Triage the output**:
   - `FAIL` — blocker. Explain the exact fix (usually re-export, regenerate the DOCX, or sync
     `public/resume.pdf`). Do not rewrite resume content to silence a mechanical failure unless
     asked.
   - `WARN` — review. Keyword gaps, non-standard headings and parsing risks are usually worth a
     one-line recommendation, not an automatic content change.
   - `INFO` — note only.

4. **Report** using the template below. Verdict: `PASS` with zero failures and no warnings;
   `PASS WITH WARNINGS` with zero failures; otherwise `FAIL`.

5. **If fixes are requested**, update `docs/Sumit_Parakh_Resume.md` and regenerate the PDF and
   DOCX, then re-run the validator. For Chrome-exported PDFs, use Arial with `font-weight: bold`
   (see `references/ats-checklist.md` for why).

## Report template

```markdown
## ATS Validation — YYYY-MM-DD

**Verdict:** PASS | PASS WITH WARNINGS | FAIL
- Files checked: `docs/Sumit_Parakh_Resume.pdf`, `.docx`, `.md`, `public/resume.pdf`
- PDF: N pages, M link annotations, K images, fonts embedded: yes/no
- DOCX: Title/H1/H2/ListBullet counts; tables/images/textboxes: 0

### Failures
- ...

### Warnings
- ...

### Keyword coverage (X/Y; still review against the target JD)
- Missing from resume: ...

### Recommended next steps
- ...
```

## Project-specific pitfalls

- **PDF bold text can extract as one word per line.** Chrome headless with Helvetica Neue and
  non-standard weights (e.g. 650) writes bold glyphs so `pdfminer`/`pypdf` returns
  `Principal | Software | Engineer`. Use Arial with `font-weight: bold`. The script's phrase check
  and single-word-line heuristic catch this; treat it as a FAIL until fixed.
- **Role title parsing:** `Full Stack Developer - Perfecto` puts a product name inside a role
  heading; ATS may read the whole string as the title. Also verify role titles against
  `career-evidence-public.md` before changing them.
- **Non-standard sections:** `Open Source`, `Honors` and `Community & Volunteering` do not map to
  standard ATS fields; this is informational unless a target ATS rejects them.
- **Education & Certifications** has no certifications listed — either rename the heading to
  `Education` or add a real certification.
- **Keyword gaps are opportunities, not defects.** Only add keywords that are truthful and backed
  by `docs/career-evidence-public.md`; tailor per job description rather than dumping every skill.
- **Resume density:** keep the PDF at 2 pages; 3+ pages is a warning unless the user wants length.

See `references/ats-checklist.md` for the detailed rubric and remediation patterns.
