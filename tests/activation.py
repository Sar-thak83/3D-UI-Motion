"""Score fresh selector output, or check the recorded baseline for metadata drift."""
from pathlib import Path
import hashlib
import json
import sys

header = Path("skills/3d-ui-motion/SKILL.md").read_text().split("---\n", 2)[1]
cases = json.loads(Path("tests/prompts.json").read_text())
if len(sys.argv) == 2:
    decisions = json.loads(Path(sys.argv[1]).read_text())
else:
    baseline = json.loads(Path("tests/routing.json").read_text())
    assert hashlib.sha256(header.encode()).hexdigest() == baseline["header"], "Repeat routing evaluation"
    decisions = baseline["decisions"]
assert len(decisions) == len(cases) and {c["activate"] for c in cases} == {True, False}
for case, decision in zip(cases, decisions):
    assert case["activate"] is decision, case["prompt"]
print(f"{len(cases)} routing cases passed", "(recorded)" if len(sys.argv)==1 else "(fresh)")
