import os
from pathlib import Path
import shutil
import subprocess
import tempfile

root = Path.cwd()
name = "3d-ui-motion"
with tempfile.TemporaryDirectory() as tmp:
    base = Path(tmp).resolve()
    home = base / "user"
    project = base / "my project"
    home.mkdir()
    project.mkdir()
    env = dict(os.environ, HOME=str(home), CODEX_HOME=str(home / ".codex"),
               DISABLE_TELEMETRY="1", XDG_CONFIG_HOME=str(home / ".config"))
    for agent, folder in [("codex", ".agents"), ("claude", ".claude")]:
        for scope in [home, project]:
            dest = scope / folder / "skills" / name
            def call(mode="install", ok=True):
                args = [root / (mode + ".sh"), "--agent", agent]
                if scope == project:
                    args.extend(["--project", scope])
                result = subprocess.run(args, env=env, capture_output=True)
                assert (result.returncode == 0) == ok, result
            call()
            call()
            assert (dest / "SKILL.md").read_bytes() == (root / "skills" / name / "SKILL.md").read_bytes()
            edit = dest / "notes"
            edit.write_text("mine")
            call(ok=False)
            call("uninstall", False)
            assert edit.read_text() == "mine"
            edit.unlink()
            call("uninstall")
            call("uninstall")
            assert not dest.exists()
            dest.symlink_to(home)
            call(ok=False)
            dest.unlink()
            dest.mkdir()
            call(ok=False)
            dest.rmdir()
    checkout = base / "checkout"
    shutil.copytree(root / "skills", checkout / "skills")
    for file in ("install.sh", "manage.py"):
        shutil.copy2(root / file, checkout)
    def upgrade():
        subprocess.run([checkout / "install.sh", "--agent", "codex", "--project", project],
                       check=True, env=env, capture_output=True)
    upgrade()
    extra = Path("skills") / name / "new.md"
    (checkout / extra).write_text("release two")
    upgrade()
    assert (project / ".agents" / extra).read_text() == "release two"
    subprocess.run([root / "uninstall.sh", "--agent", "codex", "--project", project],
                   env=env, check=True, capture_output=True)
    cli = root / "node_modules/.bin/skills"
    result = subprocess.check_output([cli, "add", root, "--list"], cwd=project, env=env)
    assert name.encode() in result
    subprocess.run([cli, "add", root, "--skill", name, "-a", "codex", "--copy", "-y"],
                   cwd=project, env=env, check=True, stdout=subprocess.PIPE)
    assert (project / ".agents/skills" / name / "SKILL.md").is_file()
    print("Four installation targets, preservation, uninstall and skills CLI passed")
