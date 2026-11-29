#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""给 JavaScript 18 章、Database 20 章写入章节精度手册，并重建 bundle。"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
from precision_js_db import MAPS  # noqa: E402

OUT = ROOT / 'scripts' / '.precision_js_db.json'
OUT.write_text(json.dumps(MAPS, ensure_ascii=False), encoding='utf-8')
subprocess.run(['node', str(ROOT / 'scripts' / 'inject_precision_js_db.js'), str(OUT)], check=True)
OUT.unlink(missing_ok=True)
