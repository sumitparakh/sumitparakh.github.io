# ATS validation checklist and remediation

## Pass criteria

**PDF (upload format)**
- 2 pages or fewer (WARN above 2)
- Extractable text, no images, embedded fonts
- No word-by-word extraction artifacts (see below)
- Every Markdown heading, bold bullet label and paragraph block present intact
- Email, phone, LinkedIn and GitHub extractable
- Contact links present as PDF link annotations (tel, mailto, LinkedIn, GitHub)

**DOCX (Word format)**
- Uses `Title`, `Heading 1`, `Heading 2` and `List Bullet` styles that match the Markdown structure
- No tables, drawings, text boxes, or populated headers/footers
- External hyperlink relationships exist for the contact line
- Each role has a month-year date range
- All Markdown blocks and phrases present

**Files**
- `docs/Sumit_Parakh_Resume.pdf` and `public/resume.pdf` are byte-identical
- Markdown is the source of truth; regenerated exports must be in sync

## Known extraction trap: Chrome PDFs and bold fonts

Chrome headless with `Helvetica Neue` and synthesized weights (e.g. `font-weight: 650`) writes
bold text glyph-by-glyph. `pdfminer` and `pypdf` then return one word per line:

```
Principal
Software
Engineer
I
```

This destroys multi-word ATS phrase matching. Fix by using `font-family: Arial, Helvetica,
sans-serif` and `font-weight: bold` when exporting via Chrome `--headless --print-to-pdf`. Verify
with `pdfminer.six` that role titles and bullet labels extract on one line.

## Content risks to review (not automatically defects)

- **Role headings with ` - `** (e.g. `Full Stack Developer - Perfecto`): ATS may treat the entire
  heading as the job title. Move product names to the context line and verify the title against
  `career-evidence-public.md`.
- **Non-standard section headings** (`Open Source`, `Honors`, `Community & Volunteering`): not
  mapped by ATS; standard `Summary`, `Experience`, `Skills`, `Education`, `Projects`, `Awards`
  parse better.
- **`Education & Certifications` with no certifications**: rename to `Education` or add real
  certification entries.
- **Date formatting**: month + year with `–` is widely accepted; use hyphens only if an ATS
  rejects en dashes.
- **Page length**: keep at 2 pages; a 3rd page needs a clear reason.
- **Filename**: upload a named file (`Sumit_Parakh_Resume.pdf`); a generic `resume.pdf` is fine
  only as a website link.

## Keyword coverage

The validator compares the resume text with the `## Skills` section of
`docs/career-evidence-public.md`. Treat missing terms as tailoring opportunities, not defects:

- Add a missing term only when it is truthful and supported by the evidence file.
- Map near-synonyms deliberately (`LLM evaluation` vs `LLM evals`, `Amazon Web Services` vs `AWS`).
- `SCSS` covers `SASS`; `Mend (SCA and SAST)` is satisfied by `Mend`.
- For a target JD, pass `--required "phrase"` for phrases that must extract intact.

## If fixes are requested

1. Edit `docs/Sumit_Parakh_Resume.md` first.
2. Re-export `docs/Sumit_Parakh_Resume.pdf`, `docs/Sumit_Parakh_Resume.docx`, and copy the PDF to
   `public/resume.pdf`.
3. Re-run `scripts/validate_ats.py`; all mechanical checks should pass before reporting back.
