"""Run with Python 3, PyYAML and a tsc on PATH. Resolve React and Three types
from an ancestor node_modules of the skill (use a temporary copy if needed).
"""
from pathlib import Path
import re
import subprocess
import yaml

root = Path(__file__).resolve().parents[1]
main = (root / "SKILL.md").read_text()
header = main.split("---\n", 2)
if len(header) != 3 or header[0]:
    raise SystemExit("Missing frontmatter")
meta = yaml.safe_load(header[1])
ui = yaml.safe_load((root / "agents/openai.yaml").read_text())["interface"]
if meta["name"] != "3d-ui-motion" or not meta["description"].strip():
    raise SystemExit("Invalid skill identity")
if not (ui["display_name"] and 25 <= len(ui["short_description"]) <= 64
        and "$" + meta["name"] in ui["default_prompt"]):
    raise SystemExit("Check interface metadata")

refs = set((root / "references").glob("*.md"))
templates = set((root / "assets/templates").glob("*"))
for folder, paths in (("references", refs), ("assets/templates", templates)):
    if not paths:
        raise SystemExit("Empty " + folder)
    for path in paths:
        if path.name not in main or not path.read_text().strip():
            raise SystemExit("Empty or unrouted " + str(path))
for doc in [root / "SKILL.md", *refs]:
    for link in re.findall(r"\]\(([^)]+)\)", doc.read_text()):
        if link.startswith(("https://", "#")):
            continue
        target = (doc.parent / link.split("#")[0]).resolve()
        if root not in target.parents or not target.is_file():
            raise SystemExit(f"Broken link in {doc.name} to {link}")
for name in re.findall(r"[a-z0-9-]+\.tsx?\b", main):
    if root / "assets/templates" / name not in templates:
        raise SystemExit("Missing template " + name)
subprocess.run(["tsc", "--noEmit", "--strict", "--target", "es2022",
                "--module", "esnext", "--moduleResolution", "bundler",
                "--jsx", "react-jsx", "--skipLibCheck", *sorted(p for p in templates if p.suffix != ".css")],
               cwd=root, check=True)
print(f"Metadata, links, {len(refs)} references and {len(templates)} templates passed.")
