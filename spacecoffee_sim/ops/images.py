"""Phase 7: camera frames sent by the UI with ``take_image`` (base64 JPEG),
kept as files under ``runs/images/`` (gitignored)."""
from __future__ import annotations

import base64
import binascii
import time
import uuid

from ..core.config import PACKAGE_ROOT

IMAGE_DIR = PACKAGE_ROOT / "runs" / "images"
MAX_BYTES = 10_000_000


def save_frame(data: str) -> str:
    """Decode a base64 JPEG (optionally a ``data:`` URL) and store it; returns the file name."""
    if "," in data[:100] and data.lstrip().startswith("data:"):
        data = data.split(",", 1)[1]
    try:
        raw = base64.b64decode(data, validate=False)
    except (binascii.Error, ValueError):
        raise ValueError("frame: not valid base64") from None
    if not raw or len(raw) > MAX_BYTES:
        raise ValueError(f"frame: empty or larger than {MAX_BYTES} bytes")
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    name = f"{time.strftime('%Y%m%d-%H%M%S')}-{uuid.uuid4().hex[:8]}.jpg"
    (IMAGE_DIR / name).write_bytes(raw)
    return name
