"""Build the same-origin image mirror after npm run build. No runtime CDN is needed."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from tempfile import gettempdir
from zipfile import ZipFile
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "dist/review/media"
CACHE = Path(gettempdir()) / "iwxt-review-images"
SOURCE = "https://iwxt-finals-shelf.greycoder0.chatgpt.site/assets/"


def fetch(digest):
    if not re.fullmatch("[a-f0-9]{64}", digest):
        raise ValueError("Invalid review media digest")
    local = CACHE / digest
    if local.exists() and sha256(local.read_bytes()).hexdigest() == digest:
        return local
    part = local.with_suffix(".part")
    subprocess.run([
        "curl", "-fsS", "--connect-timeout", "12", "--max-time", "120",
        "--retry", "3", "--retry-all-errors", "-o", str(part), SOURCE + digest
    ], check=True)
    if sha256(part.read_bytes()).hexdigest() != digest:
        raise ValueError("Image package checksum mismatch: " + digest)
    part.replace(local)
    return local


def main():
    if not (TARGET.parent / "reader.js").exists():
        raise RuntimeError("Run npm run build first")
    CACHE.mkdir(parents=True, exist_ok=True)
    manifest = (ROOT / "data/review-media.sha256").read_text().splitlines()
    with ThreadPoolExecutor(max_workers=6) as pool:
        packages = list(pool.map(fetch, manifest))
    seen = set()
    for package in packages:
        with ZipFile(package) as archive:
            for obj in archive.infolist():
                name = obj.filename
                if name in seen or not re.fullmatch(
                    r"(?:p/[a-f0-9]{2}/[a-f0-9]{16}\.webp|(?:题图|插图)/[\w-]+\.(?:webp|png|jpe?g))", name
                ):
                    raise ValueError("Unexpected review image: " + name)
                seen.add(name)
                archive.extract(obj, TARGET)
    print(f"Verified {len(packages)} packages, installed {len(seen)} review images")


if __name__ == "__main__":
    main()
