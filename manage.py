"""Offline installation for trusted, user-owned local directories."""
import argparse
import hashlib
import os
from pathlib import Path
import shutil
import tempfile

NAME = "3d-ui-motion"
SOURCE = Path(__file__).resolve().parent / "skills" / NAME
STAMP = ".3d-ui-motion-install"
PREFIX = "3d-ui-motion/v1 "


def fingerprint(folder):
    digest = hashlib.sha256()
    for path in sorted(folder.rglob("*")):
        if path.is_symlink() or not (path.is_dir() or path.is_file()):
            raise SystemExit(f"Unsafe entry {path}")
        if path == folder / STAMP:
            continue
        digest.update(os.fsencode(path.relative_to(folder)) + b"\0")
        digest.update(b"D" if path.is_dir() else b"F" + hashlib.sha256(path.read_bytes()).digest())
    return PREFIX + digest.hexdigest()


def verify(folder):
    stamp = folder / STAMP
    if (folder.is_symlink() or stamp.is_symlink() or not stamp.is_file()
            or stamp.read_text() != fingerprint(folder)):
        raise SystemExit(f"Preserving unmanaged or modified skill at {folder}")


def run():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["install", "uninstall"])
    parser.add_argument("--agent", choices=["codex", "claude"])
    parser.add_argument("--project", type=Path)
    args = parser.parse_args()
    base = (args.project or Path.home()).resolve(strict=True)
    detected = [agent for agent, directory in (("codex", ".agents"), ("claude", ".claude"))
                if shutil.which(agent) or (base / directory).is_dir()
                or (Path.home() / ("." + agent)).is_dir()]
    print("Detected:", ", ".join(detected) or "none")
    if not args.agent and len(detected) != 1:
        parser.error("Choose --agent codex or --agent claude")
    agent = args.agent or detected[0]
    parent = base / (".agents" if agent == "codex" else ".claude") / "skills"
    dest = parent / NAME
    for path in (parent.parent, parent, dest):
        if path.is_symlink():
            raise SystemExit(f"Refusing symlink {path}")
    installing = args.action == "install"
    if not installing and not dest.exists():
        print("Already absent", dest)
        return
    if installing:
        if SOURCE in dest.parents or dest == SOURCE or dest in SOURCE.parents:
            raise SystemExit("Source and destination overlap")
        if SOURCE.is_symlink() or (SOURCE / STAMP).exists():
            raise SystemExit("Use the original distribution directory")
        expected = fingerprint(SOURCE)
        if not (SOURCE / "SKILL.md").read_text().startswith(f"---\nname: {NAME}\n"):
            raise SystemExit("Invalid source metadata")
        parent.mkdir(parents=True, exist_ok=True)
    lock = parent / ("." + NAME + ".lock")
    lock.mkdir()
    try:
        if dest.exists():
            verify(dest)
        work = Path(tempfile.mkdtemp(dir=parent))
        old, new = work / "previous", work / "new"
        try:
            if installing:
                shutil.copytree(SOURCE, new, symlinks=True)
                (new / STAMP).write_text(expected)
                verify(new)
            if dest.exists():
                dest.rename(old)
            try:
                if installing:
                    new.rename(dest)
                    verify(dest)
                elif dest.exists():
                    raise RuntimeError("Removal failed")
            except BaseException:
                if installing and dest.exists() and not new.exists():
                    dest.rename(new)
                if old.exists():
                    old.rename(dest)
                raise
            if old.exists():
                shutil.rmtree(old)
        finally:
            if not old.exists():
                shutil.rmtree(work)
            else:
                print("Recovery copy retained at", old)
    finally:
        lock.rmdir()
    print("Installed" if installing else "Removed", dest)


if __name__ == "__main__":
    run()
