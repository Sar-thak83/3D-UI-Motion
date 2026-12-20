# Contributing

Use Node 24, Python 3.11+ and Chrome on macOS or Linux. In a reviewed checkout run

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install PyYAML==6.0.3
npm ci --ignore-scripts
npm test
```

For the CI browser use `./node_modules/.bin/playwright install chromium` and `CI=true npm test` on a host with Chromium system libraries. The suite uses a temporary HOME for installer tests. It runs the local CLI with telemetry disabled.

For changes to discovery, give a fresh assistant only the YAML header and the ordered prompt strings from tests/prompts.json. Ask which requests should activate the skill. Save its JSON boolean array and run `python3 tests/activation.py answers.json`. Investigate mismatches. Record the new decisions and SHA-256 of the header between delimiters including its trailing newline in tests/routing.json. CI checks the recorded evaluation against the current header. See [forward tests](skills/3d-ui-motion/references/evaluations.md) for implementation review.

Include a small reproduction, the reason for the change, dependency impact and validation results in a pull request. For visual changes include narrow and wide screenshots and describe the reduced-motion path. Use original or licensed assets and document provenance. Contributions are under MIT.
