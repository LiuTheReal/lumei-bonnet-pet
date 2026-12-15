"""Validate the bundled sprite atlas and optionally export individual PNG frames."""
import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def run():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--export", type=Path, help="directory for exported frames")
    parser.add_argument("--allow-modified", action="store_true", help="skip original SHA-256")
    args = parser.parse_args()
    meta = json.loads((ROOT / "spritesheet.json").read_text(encoding="utf-8"))
    source = ROOT / meta["source"]
    if not args.allow_modified and hashlib.sha256(source.read_bytes()).hexdigest() != meta["sha256"]:
        parser.exit(1, "Original PNG SHA-256 mismatch.\n")

    w, h = meta["cellWidth"], meta["cellHeight"]
    rows, cols = meta["rows"], meta["columns"]
    poses = {
        (s["row"], c): f'{s["id"]}/{c + 1:02d}.png'
        for s in meta["motions"] for c in range(s["frames"])
    }
    poses.update({
        (d["row"], d["column"]): f'look/{float(d["degrees"]):05.1f}.png'
        for d in meta["lookDirections"]
    })
    if len(poses) != 73 or any(not (0 <= r < rows and 0 <= c < cols) for r, c in poses):
        parser.exit(1, "Unexpected frame mapping.\n")
    with Image.open(source) as im:
        if im.format != "PNG" or im.mode != "RGBA" or im.size != (cols * w, rows * h):
            parser.exit(1, "Unexpected image format or size.\n")
        frames = {}
        for r in range(rows):
            for c in range(cols):
                frame = im.crop((c*w, r*h, (c+1)*w, (r+1)*h))
                low, high = frame.getchannel("A").getextrema()
                name = poses.get((r, c))
                if (name and (high == 0 or low != 0)) or (not name and high != 0):
                    parser.exit(1, f"Unexpected transparency at row {r}, col {c}.\n")
                if name and args.export:
                    frames[name] = frame
        for name, frame in frames.items():
            target = args.export / name
            target.parent.mkdir(parents=True, exist_ok=True)
            frame.save(target)
    print(f"OK: {len(poses)} frames, {im.width} × {im.height}, RGBA")


if __name__ == "__main__":
    run()
