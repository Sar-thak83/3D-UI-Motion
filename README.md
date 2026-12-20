# 3D UI Motion

**v1.0.0 · MIT · Agent Skill**

Give your coding assistant a way to decide what should move, how far, and when to stop. Start with a readable page. Use motion to explain a product, preserve orientation between views or confirm an action.

[Skill entrypoint](skills/3d-ui-motion/SKILL.md) · [Templates](skills/3d-ui-motion/assets/templates) · [Examples](examples) · [Release preparation](docs/release.md)

## Try it

Open [Aperture](examples/index.html) in a browser and press Tab, then Space. The pupil changes size while the control stays still. Open [Reed 01](examples/recorder.html) and scroll in both directions. The recorder turns to reveal its side controls. Short screens, unsupported browsers and reduced motion show both views together. Both demos work offline in a full checkout.

## Install

The skill itself needs no Node, Python or graphics dependencies. Choose one installation method per destination. Review the source and any third-party CLI before running it.

### Local or manual Git installation

From a reviewed checkout on macOS or Linux, use the offline scripts with Python 3.9+ and a POSIX shell. The project directory must already exist.

```sh
./install.sh --agent codex --project /path/to/project
./install.sh --agent claude --project /path/to/project
```

Omit `--project` for a user-wide installation. Omit `--agent` to detect a single environment from commands and configuration directories. When ambiguous, specify the agent explicitly.

Once the public tag exists, get that checkout with

```sh
git clone --branch v1.0.0 --depth 1 https://github.com/Sar-thak83/3d-ui-motion.git
cd 3d-ui-motion
```

Review install.sh and manage.py before installing. For a manual copy without scripts, choose an unused destination. For example, from the checkout

```sh
mkdir -p "$HOME/.agents/skills"
mkdir "$HOME/.agents/skills/3d-ui-motion" &&
  cp -R skills/3d-ui-motion/. "$HOME/.agents/skills/3d-ui-motion/"
```

| Assistant | Project directory | Global directory |
|---|---|---|
| [Codex](https://developers.openai.com/codex/skills/) | .agents/skills | ~/.agents/skills |
| [Claude Code](https://code.claude.com/docs/en/skills) | .claude/skills | ~/.claude/skills |
| Other Agent Skills clients | Copy skills/3d-ui-motion under the client's documented skills root | Depends on client |

Restart the assistant if discovery is delayed. Look for 3d-ui-motion in its skill list. Codex UI metadata is optional for other clients.

### Skills CLI

[Skills](https://github.com/vercel-labs/skills) 1.11.0 passed discovery and a local Codex copy install from this repository. Use Node 24. The GitHub shorthand below requires publication at the proposed owner and repository. Remote installation has not been tested.

```sh
npx skills add Sar-thak83/3d-ui-motion
npx skills@1.11.0 add Sar-thak83/3d-ui-motion --skill 3d-ui-motion -a codex -g
```

To test a local checkout from a separate project with the reviewed CLI installed, use `skills add /absolute/path/to/3d-ui-motion --list`. The CLI may download and execute npm code. The bundled shell installers only copy local resources.

### Upgrade or remove

Rerun the installer from a reviewed newer checkout with the same arguments. It stages the copy, compares a content digest, retains the previous version until verification and refuses modified or unmanaged folders and symlink destinations. No sudo is needed. A digest detects accidental changes and does not authenticate a release. Use trusted local directories. After a crash inspect any retained staging folder and lock under the skills root before retrying.

```sh
./uninstall.sh --agent codex --project /path/to/project
./uninstall.sh --agent claude
```

Use the original CLI to manage CLI installs. For manual copies, review and move only the copied skill folder out of discovery. Back up edits before changing methods.

## Ask your assistant

- `$3d-ui-motion Give the Save control immediate keyboard and pointer feedback. Keep the hit area stable.`
- `$3d-ui-motion Use our two supplied camera photos to explain the lens mount on scroll. Keep checkout available.`
- `$3d-ui-motion Profile our React Three Fiber viewer and stop rendering when it settles. Preserve the poster on context loss.`

## Motion intensity and technology

| Level | Purpose | Starting point |
|---|---|---|
| 0 | Static equivalent and reduced motion | Semantic HTML, stills, immediate states |
| 1 | Frequent feedback | CSS transitions or Motion springs |
| 2 | Product storytelling | Native scroll timelines, sticky layout, GSAP for synchronized tracks |
| 3 | Cinematic transitions | Shared elements, layered perspective, bounded input |
| 4 | Spatial inspection | Three.js or React Three Fiber, WebGL and optional GLSL |

The assistant loads only relevant guides. The [art direction review](skills/3d-ui-motion/references/design-direction.md) tests whether the design could fit an unrelated brand and replaces generic decoration with product evidence. Adapt one template at a time. The [scroll component](skills/3d-ui-motion/assets/templates/scroll-scene.tsx) supplies normalized progress to the product and parallax examples. The [Three.js study](skills/3d-ui-motion/assets/templates/scene-3d.tsx) lazy-loads a procedural mesh over a supplied poster.

## Performance and accessibility

At 60 Hz, allow about 16.7 ms for the entire frame. Batch reads and writes, cap pixel ratio, render on demand and profile on target hardware. Keep actions and explanatory text in the DOM. Check keyboard access, touch, zoom, live motion changes and failed WebGL. See the [verification guide](skills/3d-ui-motion/references/performance-accessibility.md).

## Contribute

Run the [validation suite](CONTRIBUTING.md) and provide a focused reproduction with visual and accessibility checks for UI changes. See the [changelog](CHANGELOG.md) and [MIT license](LICENSE).
