#!/usr/bin/env python3
"""Change la version affichée et les paramètres anti-cache (?v=...) partout.

Usage : python3 tools/bump.py 0.2.0
"""
import pathlib
import re
import sys

if len(sys.argv) != 2 or not re.fullmatch(r"\d+\.\d+\.\d+", sys.argv[1]):
    sys.exit("Usage : python3 tools/bump.py X.Y.Z")
nouvelle = sys.argv[1]
racine = pathlib.Path(__file__).resolve().parent.parent

fichiers = [racine / "index.html", *racine.joinpath("js").rglob("*.js")]
for f in fichiers:
    texte = f.read_text(encoding="utf-8")
    neuf = re.sub(r"\?v=\d+\.\d+\.\d+", f"?v={nouvelle}", texte)
    neuf = re.sub(r'VERSION = "\d+\.\d+\.\d+"', f'VERSION = "{nouvelle}"', neuf)
    if neuf != texte:
        f.write_text(neuf, encoding="utf-8")
        print("mis à jour :", f.relative_to(racine))
