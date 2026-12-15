from pathlib import Path
import subprocess
import sys


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site" / "vrc-docs"


def main() -> None:
    projects = (
        ("home", SITE),
        ("stocking-generator", SITE / "stocking-generator"),
        ("ndmf-extensions", SITE / "ndmf-extensions"),
    )
    # Build the home first because MkDocs cleans its output directory.
    for project, destination in projects:
        subprocess.run(
            [
                sys.executable, "-m", "mkdocs", "build", "--strict",
                "--config-file", str(ROOT / project / "mkdocs.yml"),
                "--site-dir", str(destination),
            ],
            cwd=ROOT,
            check=True,
        )


if __name__ == "__main__":
    main()
