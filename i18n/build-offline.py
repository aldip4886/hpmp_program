"""Copy i18n/<lang>.json into i18n/<lang>.js so pages also work when opened as files (file://).

Browsers refuse to fetch JSON from file:// pages, but they do run <script> files. shared/i18n.js
loads these .js copies only in that case; over http(s) (GitHub Pages) it always reads the .json.

The .json files are the ones to edit. Run this after every edit:
    python i18n/build-offline.py
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

for source in sorted(HERE.glob("*.json")):
    lang = source.stem
    data = json.loads(source.read_text(encoding="utf8"))
    body = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    target = HERE / f"{lang}.js"
    target.write_text(
        f"/* Generated from i18n/{lang}.json by i18n/build-offline.py. Do not edit: edit the .json and run the script. */\n"
        f"(window.I18N_OFFLINE = window.I18N_OFFLINE || {{}})[{json.dumps(lang)}] = {body};\n",
        encoding="utf8",
    )
    print(f"{source.name} -> {target.name}")
