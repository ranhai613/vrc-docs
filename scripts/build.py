import argparse
import logging
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

from mkdocs.livereload import LiveReloadServer


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site" / "vrc-docs"
PROJECTS = (
    ("home", ""),
    ("stocking-generator", "stocking-generator"),
    ("ndmf-extensions", "ndmf-extensions"),
)


def build(site: Path) -> None:
    # The home build cleans its output, so build it before the product sites.
    for project, output_directory in PROJECTS:
        subprocess.run(
            [
                sys.executable, "-m", "mkdocs", "build", "--strict",
                "--config-file", str(ROOT / project / "mkdocs.yml"),
                "--site-dir", str(site / output_directory),
            ],
            cwd=ROOT,
            check=True,
        )


def serve() -> None:
    logging.basicConfig(level=logging.INFO, format="%(levelname)s - %(message)s")
    with TemporaryDirectory(prefix="vrc-docs-preview-") as directory:
        site = Path(directory)

        def rebuild() -> None:
            build(site)

        rebuild()
        server = LiveReloadServer(
            builder=rebuild,
            host="127.0.0.1",
            port=8000,
            root=directory,
            mount_path="/vrc-docs/",
        )
        for project, _ in PROJECTS:
            server.watch(str(ROOT / project))
        server.watch(str(ROOT / "overrides"))

        try:
            server.serve()
        except KeyboardInterrupt:
            pass
        finally:
            server.shutdown()


def main() -> None:
    parser = argparse.ArgumentParser(description="Build or preview the documentation.")
    parser.add_argument("--serve", action="store_true", help="Watch and serve all three sites.")
    if parser.parse_args().serve:
        serve()
    else:
        build(SITE)


if __name__ == "__main__":
    main()
