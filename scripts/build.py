"""
Bundle modular src/*.js + assets/v5_a1_full_cutout.png (base64-inlined)
into a single zero-dependency standalone index.html ready for Wallpaper Engine & browsers.

Usage:
  python scripts/build.py
  python scripts/build.py --char assets/v5_a1_full_cutout.png
  python scripts/build.py --deploy "D:\\Steam\\steamapps\\common\\wallpaper_engine\\projects\\myprojects\\opus_5_5_concerto_3440"
"""

import argparse
import base64
import hashlib
from pathlib import Path
import shutil
import sys

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
OUT = ROOT / "index.html"

MODULE_ORDER = [
    "palette.js",
    "architecture.js",
    "harmonic-fx.js",
    "typography.js",
    "mask-choreography.js",
    "engine.js",
]

DEFAULT_CHAR = ROOT / "assets" / "v5_a1_full_cutout.png"


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def build(char_path: Path | None = None, deploy_dir: Path | None = None) -> Path:
    if char_path is None:
        char_path = DEFAULT_CHAR
    elif not char_path.is_absolute():
        char_path = (ROOT / char_path).resolve()

    if not char_path.exists():
        print(f"ERROR: Character asset not found: {char_path}", file=sys.stderr)
        sys.exit(1)

    ext = char_path.suffix.lower()
    mime = "image/webp" if ext == ".webp" else "image/png"
    b64 = base64.b64encode(char_path.read_bytes()).decode("ascii")
    data_uri = f"data:{mime};base64,{b64}"

    parts = []
    for name in MODULE_ORDER:
        mod_file = SRC / name
        if not mod_file.exists():
            print(f"ERROR: Missing source module: {mod_file}", file=sys.stderr)
            sys.exit(1)
        code = mod_file.read_text(encoding="utf-8")
        parts.append(f"// ===== MODULE: {name} =====\n{code.strip()}\n")

    bundle_js = "\n".join(parts)
    tpl = (SRC / "template.html").read_text(encoding="utf-8")
    if "/*__BUNDLE_JS__*/" not in tpl or "__CHAR_DATA_URI__" not in tpl:
        print("ERROR: template.html missing required injection placeholders.", file=sys.stderr)
        sys.exit(1)

    html = tpl.replace("/*__BUNDLE_JS__*/", bundle_js, 1).replace("__CHAR_DATA_URI__", data_uri, 1)
    OUT.write_text(html, encoding="utf-8", newline="\n")

    js_kb = len(bundle_js.encode("utf-8")) / 1024.0
    asset_mb = char_path.stat().st_size / (1024.0 * 1024.0)
    total_mb = OUT.stat().st_size / (1024.0 * 1024.0)
    print(
        f"Built {OUT} | JS: {js_kb:.1f} KB | Asset: {char_path.name} ({asset_mb:.2f} MB, {mime}) | "
        f"Total: {total_mb:.2f} MB"
    )

    if deploy_dir is not None:
        deploy_dir.mkdir(parents=True, exist_ok=True)
        copied = []
        for fname in ("index.html", "project.json", "preview.jpg"):
            src_f = ROOT / fname
            if not src_f.exists():
                print(f"WARN: Skipping missing deploy file: {src_f}", file=sys.stderr)
                continue
            dst_f = deploy_dir / fname
            shutil.copy2(src_f, dst_f)
            s_hash = sha256_file(src_f)
            d_hash = sha256_file(dst_f)
            if s_hash != d_hash:
                print(f"ERROR: SHA256 mismatch for {dst_f}", file=sys.stderr)
                sys.exit(1)
            copied.append(f"{fname} ({dst_f.stat().st_size:,} B, sha256:{d_hash[:12]})")
        print(f"Deployed -> {deploy_dir}\n  " + "\n  ".join(copied))

    return OUT


def main() -> None:
    ap = argparse.ArgumentParser(description="Build standalone Opus 5.5 Wallpaper Engine HTML bundle.")
    ap.add_argument("--char", type=Path, default=None, help="Path to transparent PNG/WebP character cutout.")
    ap.add_argument("--deploy", type=Path, default=None, help="Optional Wallpaper Engine project folder to copy bundle into.")
    args = ap.parse_args()
    build(char_path=args.char, deploy_dir=args.deploy)


if __name__ == "__main__":
    main()
