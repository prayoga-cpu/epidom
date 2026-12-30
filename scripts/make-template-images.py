#!/usr/bin/env python3
"""Draws a picture of each free workbook for its page, from the workbook itself.

    python3 scripts/make-template-images.py <html-folder>

Reads the .xlsx files in public/templates and writes one small HTML page per
picture (the cells, colours and column widths found in the file). Then
scripts/shoot-template-images.mjs turns those pages into WebP files. Run it
again whenever make-kitchen-templates.py changes a file.

    python3 scripts/make-template-images.py --check public/templates/*.xlsx

lists the numbers and dates wider than their column (Excel prints ##### there).
"""
import datetime as dt
import html
import json
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
EPOCH = dt.date(1899, 12, 30)
WIDTH, HEIGHT = 1200, 675
# Which two sheets show the file best (position in the workbook), one entry per
# template in the order make-kitchen-templates.py builds them.
VIEWS = [(1, 0), (1, 0), (0, 1), (0, 1), (0, 1), (0, 2), (1, 0), (0, 2), (0, 1), (1, 0), (0, 1), (1, 0), (1, 0)]
CONTENT = os.path.join(ROOT, "src", "features", "marketing", "landing", "content")


def number(v, fmt, l):
    if fmt in (14, 17, 20):
        if fmt == 20:
            m = round(v * 1440)
            return f"{m // 60:02}:{m % 60:02}"
        d = EPOCH + dt.timedelta(int(v))
        return d.strftime({14: "%d/%m/%Y", 17: "%m/%Y"}[fmt])
    if fmt in (9, 165):
        s = f"{v * 100:.{0 if fmt == 9 else 1}f}%"
    elif fmt == 164:
        s = f"{v:,.4f}"
    elif fmt == 3:
        s = f"{v:,.0f}"
    elif fmt == 4:
        s = f"{v:,.2f}"
    else:
        s = f"{v:,.2f}".rstrip("0").rstrip(".") if v != int(v) else str(int(v))
    return s if l == "en" else s.replace(",", "\u00a0").replace(".", ",") if l == "fr" else s.replace(",", "_").replace(".", ",").replace("_", ".")


class Book:
    def __init__(self, path, l):
        self.z, self.l = zipfile.ZipFile(path), l
        st = ET.fromstring(self.z.read("xl/styles.xml"))
        fonts = [(f.find("m:b", NS) is not None, float(f.find("m:sz", NS).get("val")) if f.find("m:sz", NS) is not None else 11,
                  f.find("m:color", NS).get("rgb") if f.find("m:color", NS) is not None else None) for f in st.find("m:fonts", NS)]
        fills = [(f.find(".//m:fgColor", NS).get("rgb") if f.find(".//m:fgColor", NS) is not None else None) for f in st.find("m:fills", NS)]
        borders = [[side.tag.split("}")[1] for side in b if side.get("style")] for b in st.find("m:borders", NS)]
        self.xf = [(int(x.get("numFmtId", 0)), fonts[int(x.get("fontId", 0))], fills[int(x.get("fillId", 0))], borders[int(x.get("borderId", 0))],
                    (x.find("m:alignment", NS) is not None and x.find("m:alignment", NS).get("wrapText") == "1")) for x in st.find("m:cellXfs", NS)]
        dxfs = st.find("m:dxfs", NS)
        self.dxf = [(d.find(".//m:font/m:color", NS).get("rgb"), d.find(".//m:bgColor", NS).get("rgb")) if d.find(".//m:font/m:color", NS) is not None and d.find(".//m:bgColor", NS) is not None else None
                    for d in dxfs] if dxfs is not None else []
        shared = "xl/sharedStrings.xml"
        self.shared = ["".join(t.text or "" for t in si.iter("{%s}t" % NS["m"])) for si in ET.fromstring(self.z.read(shared))] if shared in self.z.namelist() else []
        self.names = [s.get("name") for s in ET.fromstring(self.z.read("xl/workbook.xml")).find("m:sheets", NS)]

    def cells(self, i):
        root = ET.fromstring(self.z.read(f"xl/worksheets/sheet{i + 1}.xml"))
        widths = {}
        for c in root.iterfind("m:cols/m:col", NS):
            for k in range(int(c.get("min")), min(int(c.get("max")), 26) + 1):
                widths[k] = float(c.get("width"))
        out = {}
        for row in root.iterfind("m:sheetData/m:row", NS):
            r = int(row.get("r"))
            if r > 45:
                break
            for c in row:
                m = re.match(r"([A-Z]+)(\d+)$", c.get("r"))
                if len(m.group(1)) > 1:
                    continue
                v, t = c.find("m:v", NS), c.get("t")
                raw = "".join(x.text or "" for x in c.iter("{%s}t" % NS["m"])) if t == "inlineStr" else (v.text or "") if v is not None else ""
                if t == "s":
                    raw = self.shared[int(raw)]
                elif t not in ("str", "inlineStr") and raw:
                    raw = float(raw)
                out[ord(m.group(1)) - 64, r] = (raw, int(c.get("s", 0)))
        rules = [(cf.get("sqref"), rule.find("m:formula", NS).text or "", int(rule.get("dxfId") or 0)) for cf in root.iterfind("m:conditionalFormatting", NS) for rule in cf if rule.get("type") == "expression"]
        merged = [x.get("ref") for x in root.iterfind("m:mergeCells/m:mergeCell", NS)]
        return out, widths, rules, merged

    def tint(self, rules, cells, col, r):
        """Applies the simple rules (a column equals a text); others keep the plain cell."""
        for ref, f, d in rules:
            a = re.match(r"([A-Z])(\d+):([A-Z])(\d+)$", ref)
            m = re.match(r'\$?([A-Z])\$?(\d+)="([^"]+)"$', f)
            if not a or not m or not (ord(a[1]) - 64 <= col <= ord(a[3]) - 64 and int(a[2]) <= r <= int(a[4])):
                continue
            c = ord(m[1]) - 64 if f.startswith("$") else col
            if cells.get((c, r), ("",))[0] == m[3] and d < len(self.dxf) and self.dxf[d]:
                return self.dxf[d]
        return None


def page(book, i):
    cells, widths, rules, _ = book.cells(i)
    last_col = max(c for (c, r) in cells if r > 2) if any(r > 2 for _, r in cells) else 1
    last_row = max(r for _, r in cells)
    filled = max((r for (c, r), (raw, s) in cells.items() if raw != "" and (s is None or book.xf[s][2] is None or raw != 0)), default=1)
    rows = min(last_row, 34, filled + 3)
    px = {c: round(widths.get(c, 9) * 7 + 5) for c in range(1, last_col + 1)}
    grid = sum(px.values()) + 34
    titled = not any(r <= 2 and c > 1 for c, r in cells)
    e, rgb = html.escape, lambda c: "#" + c[-6:]
    o = '<tr class="k"><th></th>' + "".join(f"<th>{chr(64 + c)}</th>" for c in px) + "</tr>"
    for r in range(1, rows + 1):
        o += f'<tr><th class="n">{r}</th>'
        for c in px:
            if titled and r <= 2 and c > 1:
                continue
            raw, s = cells.get((c, r), ("", None))
            style, text = "", ""
            if s is not None:
                fmt, (bold, size, colour), fill, border, wrap = book.xf[s]
                text = number(raw, fmt, book.l) if isinstance(raw, float) else str(raw)
                style = f"font-size:{size * 4 / 3:.1f}px;" + ("font-weight:700;" if bold else "") + (f"color:{rgb(colour)};" if colour else "") + (f"background:{rgb(fill)};" if fill else "")
                style += ("box-shadow:inset 0 0 0 .5px #d0d0d8;" if len(border) == 4 else "".join(f"border-{b}:1px solid #b9b9c4;" for b in border)) + ("text-align:right;" if isinstance(raw, float) else "") + ("white-space:normal;" if wrap else "")
                if any("ISNA(MATCH(ROW()" in f for _, f, _ in rules) and c == 1 and r > 3 and text and not any(cells.get((k, r), ("",))[0] for k in (2, 3, 4)) and r < 52:
                    style += "font-weight:700;color:#0b1f3a;"  # a section heading of the printed menu
                if not titled and not wrap:
                    style += "overflow:visible;"  # a long name runs into the empty cell beside it
                t = book.tint(rules, cells, c, r)
                if t:
                    style += f"color:{rgb(t[0])};background:{rgb(t[1])};font-weight:700;"
            span = f' colspan="{len(px)}"' if titled and r <= 2 else ""
            o += f'<td{span} style="{style}">{e(text)}</td>'
        o += "</tr>"
    tabs = "".join(f'<b class="{"on" if k == i else ""}">{e(n)}</b>' for k, n in enumerate(book.names))
    zoom = min(1.35, max(WIDTH / grid, .95))
    return f"""<!doctype html><meta charset="utf-8"><style>*{{box-sizing:border-box}}body{{margin:0;width:{WIDTH}px;max-height:{HEIGHT}px;overflow:hidden;position:relative;padding-bottom:38px;background:#fff;font-family:Carlito,Calibri,"Helvetica Neue",Arial,sans-serif;color:#1b1b22}}
.g{{zoom:{zoom:.3f};width:{grid}px}}table{{border-collapse:collapse;table-layout:fixed;width:{grid}px}}td{{height:24px;padding:2px 5px;white-space:nowrap;overflow:hidden;vertical-align:middle;line-height:1.2}}
th{{background:#f3f3f6;color:#6a6a78;font:400 12px/20px "Helvetica Neue",Arial,sans-serif;border:1px solid #e0e0e7}}th.n{{width:34px}}
.t{{position:absolute;left:0;right:0;bottom:0;height:38px;background:#f3f3f6;border-top:1px solid #d5d5de;display:flex;padding:0 12px;gap:2px;font-size:15px;white-space:nowrap;overflow:hidden}}.t b{{font-weight:400;padding:9px 16px;color:#5a5a68}}.t b.on{{background:#fff;color:#3c45a5;font-weight:700;border-bottom:3px solid #3c45a5}}</style>
<div class="g"><table><colgroup><col style="width:34px">{"".join(f'<col style="width:{w}px">' for w in px.values())}</colgroup>{o}</table></div><div class="t">{tabs}</div>"""


def too_narrow(book):
    """Numbers and dates wider than their column: Excel would print ##### there."""
    for i, name in enumerate(book.names):
        cells, widths, _, merged = book.cells(i)
        inside = {(ord(m[0]) - 64, int(re.match(r"[A-Z](\d+)", m)[1])) for m in merged}
        for (c, r), (raw, s) in cells.items():
            if isinstance(raw, float) and s is not None and (c, r) not in inside:
                fmt, (bold, size, _c), *_rest = book.xf[s]
                need = sum(0.52 if x in ".,-:\u00a0" else 0.76 if x == "/" else 1.4 if x == "%" else 1 for x in number(raw, fmt, book.l)) * size / 11 * (1.03 if bold else 1) + 0.72
                if need > widths.get(c, 9.1):
                    yield f"{name}!{chr(64 + c)}{r} {number(raw, fmt, book.l)} needs {need:.1f}, column is {widths.get(c, 9.1)}"


if __name__ == "__main__":
    if sys.argv[1] == "--check":
        bad = 0
        for f in sorted(sys.argv[2:]):
            hits = list(too_narrow(Book(f, "en")))
            bad += len(hits)
            if hits:
                print(os.path.basename(f), len(hits), "·", "; ".join(hits[:3]))
        sys.exit(f"{bad} cells too narrow" if bad else 0)
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    previews = json.load(open(os.path.join(CONTENT, "template-previews.json"), encoding="utf-8"))
    per_language = len(VIEWS)
    index = {}
    for k, (slug, p) in enumerate(previews.items()):
        l = ("fr", "en", "id", "th")[k // per_language]
        book = Book(os.path.join(ROOT, "public", p["file"].lstrip("/")), "en" if l == "th" else l)
        for n, i in enumerate(VIEWS[k % per_language], 1):
            with open(os.path.join(out, f"{slug}-{n}.html"), "w", encoding="utf-8") as fh:
                fh.write(page(book, i))
            index.setdefault(slug, []).append({"src": f"/template-images/{slug}-{n}.webp", "sheet": book.names[i]})
    with open(os.path.join(CONTENT, "template-images.json"), "w", encoding="utf-8") as fh:
        json.dump(index, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    print(sum(map(len, index.values())), "pictures")
