"""Structural checks only; human language and visual review remain mandatory."""
import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HEADINGS = ["Story", "Chinese Translation", "New Vocabulary", "Vocabulary in Context", "Vocabulary Review", "Collocations", "Word Families", "Confusing Words", "Grammar Focus", "Business Dialogue", "Study Checklist"]
errors = []
def check(condition, message):
    if not condition:
        errors.append(message)

chapters = sorted((ROOT / "chapters").glob("chapter-*.md"))
answers = (ROOT / "answers/answer-key.md").read_text(encoding="utf-8")
words = []
for i, path in enumerate(chapters, 1):
    n = f"{i:02d}"
    s = path.read_text(encoding="utf-8")
    check(path.stem == f"chapter-{n}", f"{path}: chapter sequence")
    check(bool(re.match(rf"# Chapter {n} — ", s)), f"{path}: title")
    check(re.findall(r"^## (.*)$", s, re.M) == [f"{j:02d}. {h}" for j,h in enumerate(HEADINGS,1)], f"{path}: modules")
    vocab = s.split("## 03. New Vocabulary")[1].split("## 04. Vocabulary in Context")[0]
    rows = re.findall(r"^\| (\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|", vocab, re.M)
    expected = 25 if i <= 3 else 45 if i <= 33 else 40 if i <= 59 else 35
    check(len(rows)==expected, f"{path}: vocabulary quota")
    for num, word, ipa, pos, meaning in rows:
        check(int(num)==len(words)+1, f"{path}: word number {num}")
        words.append((word.strip(),ipa.strip(),pos.strip(),meaning.strip(),str(i)))
    qpath = ROOT / "exercises" / f"chapter-{n}-quiz.md"
    q = qpath.read_text(encoding="utf-8")
    check(re.findall(r"^\*\*(\d+)\. ",q,re.M)==list(map(str,range(1,16))), f"{qpath}: question sequence")
    check(len(re.findall(r"^- [A-D]\. ",q,re.M))==60, f"{qpath}: options")
    check(not re.search(r"^\s{3,}- [A-D]\. ",q,re.M), f"{qpath}: nested options")
    check(len(re.findall(r"^\*\*\d+\. ",q,re.M))==15, f"{qpath}: bold question headings")
    a = re.search(rf"^## \[Chapter {n}\].*\n([\s\S]*?)(?=^## |\Z)",answers,re.M)
    check(bool(a) and re.findall(r"^(\d+)\. \*\*[A-D]\*\*",a.group(1),re.M)==list(map(str,range(1,16))), f"{path}: answers")
    image_exts = ("jpg", "jpeg", "png", "svg", "webp")
    existing_images = [ext for ext in image_exts if (ROOT / "assets/images" / f"chapter-{n}.{ext}").is_file()]
    check(bool(existing_images), f"{path}: illustration")
    check(any(f"../assets/images/chapter-{n}.{ext}" in s for ext in existing_images), f"{path}: illustration reference")
    for link in re.findall(r"\]\(([^)]+)\)",s):
        target=link.split("#")[0]
        if target and not re.match(r"https?://",target):
            check((path.parent/target).exists(),f"{path}: broken link {link}")
check(len({w[0].casefold() for w in words})==len(words),"Duplicate headwords")
with (ROOT/"vocabulary/vocabulary.csv").open(encoding="utf-8",newline="") as f:
    indexed=[tuple(row[k] for k in ("word","ipa","pos","meaning","first_focus_chapter")) for row in csv.DictReader(f)]
check(indexed==words,"CSV and chapter vocabulary mismatch")
for error in errors:
    print("FAIL:",error)
print(f"{len(chapters)} chapters, {len(words)} headwords; {len(errors)} structural errors")
raise SystemExit(bool(errors))
