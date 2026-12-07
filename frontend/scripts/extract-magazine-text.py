"""
Extract searchable UTF-8 text from published Qscience PDF issues under public/downloads/
so scripts/generate-seo-ai.mjs embeds deep full-text indexing inside /llms-full.txt
and /qscience/<issue-id>.md for search engines and AI assistants.
"""

import json
import pathlib
import re
import unicodedata
import fitz

ROOT = pathlib.Path(__file__).resolve().parent.parent
MAG_JS = ROOT / 'src' / 'data' / 'magazine.js'
PUB_DIR = ROOT / 'public'
OUT_DIR = ROOT / 'src' / 'data' / 'magazine-text'


def parse_issue_pdfs():
    src = MAG_JS.read_text(encoding='utf-8')
    issues = re.findall(
        r"id:\s*'([^']+)'[\s\S]*?pdfUrl:\s*'([^']+)'",
        src,
    )
    return issues


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    pairs = parse_issue_pdfs()
    if not pairs:
        print('No magazine issues with pdfUrl found in src/data/magazine.js')
        return
    for issue_id, pdf_url in pairs:
        pdf_path = PUB_DIR / pdf_url.lstrip('/')
        if not pdf_path.is_file():
            alt = PUB_DIR / 'downloads' / 'Qscience_Issue_01_Algiers1_Quanta.pdf'
            if issue_id == 'issue-01' and alt.is_file():
                pdf_path = alt
        if not pdf_path.is_file():
            print(f'Skipping {issue_id}: PDF not found at {pdf_path}')
            continue
        doc = fitz.open(pdf_path)
        chunks = [f'# {issue_id} — Extracted PDF Text ({len(doc)} pages)\n']
        for idx, page in enumerate(doc, start=1):
            raw = page.get_text('text') or ''
            norm = unicodedata.normalize('NFKC', raw)
            cleaned = '\n'.join(line.strip() for line in norm.splitlines() if line.strip())
            if cleaned:
                chunks.append(f'## PDF Page {idx}\n\n{cleaned}\n')
        out_file = OUT_DIR / f'{issue_id}.txt'
        out_file.write_text('\n'.join(chunks), encoding='utf-8')
        print(f'Extracted {len(doc)} pages -> {out_file}')


if __name__ == '__main__':
    main()
