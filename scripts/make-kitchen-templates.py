#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Builds the free kitchen templates of the search landing pages: fourteen Excel
workbooks (recipe costing, fridge temperatures, cleaning plan, stock count,
opening budget, allergen chart, staff roster, opening and closing checklist,
profit and loss, drink costing, permit tracker, menu, price labels) and five printable
forms, one file per
language, plus the previews the pages show.

    python3 scripts/make-kitchen-templates.py            # .xlsx + previews
    python3 scripts/make-kitchen-templates.py --html DIR # the printable forms as
                                                         # HTML; print each to
                                                         # public/templates/*.pdf
                                                         # (A4 landscape)

Standard library only. Every formula is stored with its value, so a viewer that
does not recalculate still shows numbers; Excel recalculates on opening.
"""
import calendar
import datetime as dt
import html
import json
import os
import sys
import zipfile
from xml.sax.saxutils import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "templates")
PREVIEW = os.path.join(ROOT, "src", "features", "marketing", "landing", "content", "template-previews.json")
EPOCH = dt.date(1899, 12, 30)
FIRST = 5  # first data row of a table sheet
YEAR = 2027
LANGS = ("fr", "en", "id", "th")

# ── cell styles (index = position in <cellXfs>) ─────────────────────────────
FONTS = ['<font><sz val="11"/><name val="Calibri"/></font>', '<font><b/><sz val="16"/><name val="Calibri"/></font>',
         '<font><sz val="10"/><color rgb="FF666666"/><name val="Calibri"/></font>',
         '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>', '<font><b/><sz val="12"/><name val="Calibri"/></font>']
XFS = {  # name: (numFmt, font, fill, border, wrap)
    "plain": (0, 0, 0, 0, 0), "title": (0, 1, 0, 0, 0), "help": (0, 2, 0, 0, 0), "head": (0, 3, 2, 1, 1),
    "text": (0, 0, 0, 1, 1), "num": (0, 0, 0, 1, 0), "money": (4, 0, 0, 1, 0), "date": (14, 0, 0, 1, 0), "time": (20, 0, 0, 1, 0),
    "ctext": (0, 0, 3, 1, 0), "cnum": (0, 0, 3, 1, 0), "cmoney": (4, 0, 3, 1, 0), "cdate": (14, 0, 3, 1, 0), "big": (0, 4, 0, 0, 0),
    "wrap": (0, 0, 0, 0, 1), "unit": (164, 0, 0, 1, 0), "cunit": (164, 0, 3, 1, 0), "pct": (9, 0, 0, 1, 0), "cpct": (165, 0, 3, 1, 0), "chead": (0, 4, 3, 1, 1),
    # the printed menu and the price labels; a trailing 0 = whole numbers (rupiah, baht)
    "pmoney": (4, 0, 0, 0, 0), "pmoney0": (3, 0, 0, 0, 0), "lname": (0, 4, 0, 2, 0), "lnone": (0, 0, 0, 3, 0), "lprice": (4, 1, 0, 4, 0), "lprice0": (3, 1, 0, 4, 0),
    "lkg": (4, 2, 0, 4, 0), "lkg0": (3, 2, 0, 4, 0), "lnote": (0, 2, 0, 5, 0), "lfoot": (0, 2, 0, 6, 0), "lfend": (0, 0, 0, 7, 0),
}
SID = {k: i for i, k in enumerate(XFS)}
# none, box, then the four quarters of a price label: top left, top right, left, right, bottom left, bottom right
BORDERS = [(), ("left", "right", "top", "bottom"), ("left", "top"), ("right", "top"), ("left",), ("right",), ("left", "bottom"), ("right", "bottom")]


def styles():
    xfs = "".join(
        f'<xf numFmtId="{n}" fontId="{f}" fillId="{fl}" borderId="{b}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"{" wrapText=" + chr(34) + "1" + chr(34) if w else ""}/></xf>'
        for n, f, fl, b, w in XFS.values())
    side = lambda s: f'<{s} style="thin"><color rgb="FFD9D9DE"/></{s}>'
    fill = lambda c: f'<fill><patternFill patternType="solid"><fgColor rgb="{c}"/><bgColor indexed="64"/></patternFill></fill>'
    dxf = lambda fg, bg: f'<dxf><font><b/><color rgb="{fg}"/></font><fill><patternFill patternType="solid"><bgColor rgb="{bg}"/></patternFill></fill></dxf>'
    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0.0000"/><numFmt numFmtId="165" formatCode="0.0%"/></numFmts>'
        f'<fonts count="{len(FONTS)}">{"".join(FONTS)}</fonts>'
        f'<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>{fill("FF0B1F3A")}{fill("FFF4F1E4")}</fills>'
        f'<borders count="{len(BORDERS)}">' + "".join(f'<border>{"".join(side(s) if s in b else f"<{s}/>" for s in ("left", "right", "top", "bottom"))}<diagonal/></border>' for b in BORDERS) + "</borders>"
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        f'<cellXfs count="{len(XFS)}">{xfs}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
        f'<dxfs count="4">{dxf("FFA11212", "FFFBD5D5")}{dxf("FF8A4B00", "FFFFE8C2")}{dxf("FF1B6B36", "FFD5F2DE")}<dxf><font><b/><color rgb="FF0B1F3A"/></font></dxf></dxfs></styleSheet>')


RED, AMBER, GREEN = 0, 1, 2


def serial(v):
    if isinstance(v, dt.date):
        return (v - EPOCH).days
    if isinstance(v, dt.time):
        return round((v.hour * 60 + v.minute) / 1440, 10)
    return v


def cell(ref, value=None, style="plain", formula=None):
    s, value = SID[style], serial(value)
    if formula is not None:
        f = f"<f>{escape(formula)}</f>"
        if value is None:
            value = ""
        if isinstance(value, str):
            return f'<c r="{ref}" s="{s}" t="str">{f}<v>{escape(value)}</v></c>'
        return f'<c r="{ref}" s="{s}">{f}<v>{value}</v></c>'
    if value is None or value == "":
        return f'<c r="{ref}" s="{s}"/>'
    if isinstance(value, str):
        return f'<c r="{ref}" s="{s}" t="inlineStr"><is><t xml:space="preserve">{escape(value)}</t></is></c>'
    return f'<c r="{ref}" s="{s}"><v>{value}</v></c>'


def q(s):
    return s.replace('"', '""')


def L(i):
    return chr(65 + i)


class Sheet:
    def __init__(self, name, title, help_text, widths, freeze=True):
        assert len(name) <= 31 and not set(name) & set("[]:*?/\\'"), name
        self.name, self.widths, self.freeze, self.portrait = name, widths, freeze, False
        self.rows, self.heights, self.dv, self.cf = {}, {1: 24}, [], []
        self.put("A1", title, "title")
        self.put("A2", help_text, "help")

    def put(self, ref, value=None, style="plain", formula=None):
        col, r = ref[0], int(ref[1:])
        self.rows.setdefault(r, {})[col] = cell(ref, value, style, formula)

    def head(self, labels, r=FIRST - 1):
        for i, h in enumerate(labels):
            self.put(f"{L(i)}{r}", h, "head")
        self.heights[r] = 32

    def options(self, ref, source):
        f = source if isinstance(source, str) else '"' + q(",".join(source)) + '"'
        assert len(f) <= 257, f
        self.dv.append(f'<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="{ref}"><formula1>{escape(f)}</formula1></dataValidation>')

    def colour(self, ref, formula, dxf):
        n = len(self.cf) + 1
        self.cf.append(f'<conditionalFormatting sqref="{ref}"><cfRule type="expression" dxfId="{dxf}" priority="{n}"><formula>{escape(formula)}</formula></cfRule></conditionalFormatting>')

    def xml(self, active):
        rows = "".join(
            f'<row r="{r}"' + (f' ht="{self.heights[r]}" customHeight="1"' if r in self.heights else "") + ">" + "".join(c for _, c in sorted(self.rows[r].items())) + "</row>"
            for r in sorted(self.rows))
        cols = "".join(f'<col min="{i}" max="{i}" width="{w}" customWidth="1"/>' for i, w in enumerate(self.widths, 1))
        pane = f'<pane ySplit="{FIRST - 1}" topLeftCell="A{FIRST}" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A{FIRST}" sqref="A{FIRST}"/>' if self.freeze else ""
        dv = f'<dataValidations count="{len(self.dv)}">{"".join(self.dv)}</dataValidations>' if self.dv else ""
        return ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
                '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>'
                f'<sheetViews><sheetView{" tabSelected=" + chr(34) + "1" + chr(34) if active else ""} showGridLines="0" workbookViewId="0">{pane}</sheetView></sheetViews>'
                f'<sheetFormatPr defaultRowHeight="15"/><cols>{cols}</cols><sheetData>{rows}</sheetData>{"".join(self.cf)}{dv}'
                '<pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" ' + ('orientation="portrait" fitToHeight="1"' if self.portrait else 'orientation="landscape" fitToHeight="0"') + "/></worksheet>")


def save(name, sheets):
    main = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
    rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    pkg = "http://schemas.openxmlformats.org/package/2006"
    ct = "application/vnd.openxmlformats-officedocument.spreadsheetml"
    x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    n = range(1, len(sheets) + 1)
    files = {
        "[Content_Types].xml": x + f'<Types xmlns="{pkg}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="{ct}.sheet.main+xml"/>'
        + "".join(f'<Override PartName="/xl/worksheets/sheet{i}.xml" ContentType="{ct}.worksheet+xml"/>' for i in n) + f'<Override PartName="/xl/styles.xml" ContentType="{ct}.styles+xml"/></Types>',
        "_rels/.rels": x + f'<Relationships xmlns="{pkg}/relationships"><Relationship Id="rId1" Type="{rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        "xl/workbook.xml": x + f'<workbook xmlns="{main}" xmlns:r="{rel}"><sheets>' + "".join(f'<sheet name="{escape(s.name)}" sheetId="{i}" r:id="rId{i}"/>' for i, s in enumerate(sheets, 1)) + '</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>',
        "xl/_rels/workbook.xml.rels": x + f'<Relationships xmlns="{pkg}/relationships">' + "".join(f'<Relationship Id="rId{i}" Type="{rel}/worksheet" Target="worksheets/sheet{i}.xml"/>' for i in n) + f'<Relationship Id="rId{len(sheets) + 1}" Type="{rel}/styles" Target="styles.xml"/></Relationships>',
        "xl/styles.xml": styles(),
    }
    for i, s in enumerate(sheets, 1):
        files[f"xl/worksheets/sheet{i}.xml"] = s.xml(i == 1)
    path = os.path.join(OUT, name)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for fname, content in files.items():
            info = zipfile.ZipInfo(fname, (2026, 12, 30, 0, 0, 0))  # same bytes on every run
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, content)
    print(f"{name:42} {os.path.getsize(path):>7} bytes")


def tr(*v):
    assert len(v) == len(LANGS)
    return dict(zip(LANGS, v))


HELP = tr("Aide", "Help", "Bantuan", "วิธีใช้")
HELP_TITLE = tr("Comment utiliser ce fichier", "How to use this file", "Cara memakai file ini", "วิธีใช้ไฟล์นี้")
MADE = tr("Modèle gratuit d'Epidom. Dernière version et explications :", "Free template by Epidom. Latest version and explanations:", "Template gratis dari Epidom. Versi terbaru dan penjelasan:", "เทมเพลตฟรีจาก Epidom เวอร์ชันล่าสุดและคำอธิบาย:")
WHITE = tr("Remplissez les cases blanches. Les cases beiges se calculent : n'écrivez pas dedans. Les lignes déjà remplies sont des exemples.",
           "Fill in the white cells. Beige cells are calculated: do not type over them. The lines already filled in are examples.",
           "Isi sel putih. Sel krem dihitung otomatis: jangan diketik. Baris yang sudah terisi adalah contoh.",
           "กรอกเฉพาะช่องสีขาว ช่องสีครีมคำนวณให้เอง อย่าพิมพ์ทับ แถวที่กรอกไว้แล้วเป็นตัวอย่าง")
PREFIX = {"fr": "", "en": "/en", "id": "/id", "th": "/th"}


def help_sheet(l, lines, slug):
    s = Sheet(HELP[l], HELP_TITLE[l], "", [110], freeze=False)
    r = 4
    for n, line in enumerate(lines, 1):
        s.put(f"A{r}", f"{n}. {line}", "wrap")
        s.heights[r] = 34
        r += 1
    s.put(f"A{r + 1}", MADE[l], "help")
    s.put(f"A{r + 2}", f"https://www.epidom.fr{PREFIX[l]}/{slug}")
    return s


def money(v, l, digits=2):
    if v is None or v == "":
        return ""
    s = f"{v:,.{0 if l == 'id' else digits}f}"
    return s.replace(",", "\u202f").replace(".", ",") if l == "fr" else s.replace(",", ".") if l == "id" else s


def pct(v, l):
    return "" if v == "" else f"{v * 100:.1f}".replace(".", "," if l in ("fr", "id") else ".") + ("\u00a0%" if l == "fr" else "%")


previews = {}


def preview(slug, file, sheets, title, head, rows, pdf=None):
    previews[slug] = {"file": f"/templates/{file}", "sheets": sheets, "title": title, "head": head, "rows": rows}
    if pdf:
        previews[slug]["pdf"] = f"/templates/{pdf}"


# ── 1. Recipe costing ───────────────────────────────────────────────────────
COST_SLUG = tr("fiche-technique-cuisine-excel", "recipe-costing-template", "template-hpp-excel", "recipe-costing-template-th")


def costing(l):
    slug = COST_SLUG[l]
    n_ing, n_rec, n_sum = tr("Ingrédients", "Ingredients", "Bahan", "วัตถุดิบ")[l], tr("Fiche", "Recipe", "Resep", "สูตร")[l], tr("Synthèse", "Summary", "Ringkasan", "สรุป")[l]
    units = tr(["g", "ml", "pièce"], ["g", "ml", "pc"], ["g", "ml", "pcs"], ["g", "ml", "ชิ้น"])[l]
    ING = tr([("Pâte brisée", 3.0, 1000, 0), ("Lardons", 9.0, 1000, 0), ("Œufs", 10.5, 30, 2), ("Crème liquide", 3.5, 1000, 1)],
             [("Sourdough, sliced", 8.4, 12, 2), ("Avocado", 20, 10, 2), ("Eggs", 12, 30, 2), ("Feta", 16, 1000, 0)],
             [("Biji kopi", 280000, 1000, 0), ("Susu UHT", 20000, 1000, 1), ("Sirup gula aren", 50000, 1000, 1)],
             [("หมูสับ", 160, 1000, 0), ("ข้าวสาร", 200, 5000, 0), ("ใบกะเพรา", 15, 100, 0), ("ไข่ไก่", 130, 30, 2), ("น้ำมันพืช", 55, 1000, 1)])[l]
    REC = tr([(0, 250, 0), (1, 200, 0), (2, 4, 0), (3, 400, 0)], [(0, 2, 0), (1, 1, 0.1), (2, 2, 0), (3, 30, 0)], [(0, 18, 0), (1, 150, 0), (2, 20, 0)],
             [(0, 120, 0), (1, 100, 0), (2, 15, 0), (3, 1, 0), (4, 15, 0)])[l]
    dish, portions, pack, target, tax, price = tr(("Quiche lorraine", 8, 0, 0.3, 0.1, 4.5), ("Avocado toast with eggs", 1, 0, 0.3, 0.1, 19), ("Es kopi susu gula aren", 1, 1500, 0.35, 0, 28000), ("ข้าวกะเพราหมูไข่ดาว", 1, 0, 0.35, 0.07, 95))[l]
    NI, NR, LINES = 300, 10, 25
    ilast, rlast = FIRST + NI - 1, FIRST + LINES - 1
    s = Sheet(n_ing, tr("Prix d'achat des ingrédients", "What your ingredients cost", "Harga beli bahan", "ราคาซื้อวัตถุดิบ")[l], WHITE[l], [32, 24, 15, 16, 10, 18, 15])
    s.head(tr(["Ingrédient", "Fournisseur", "Prix du colis (HT)", "Contenu du colis", "Unité", "Prix par unité", "Prix relevé le"], ["Ingredient", "Supplier", "Pack price (ex tax)", "Pack contains", "Unit", "Price per unit", "Price checked on"],
              ["Bahan", "Pemasok", "Harga per kemasan", "Isi kemasan", "Satuan", "Harga per satuan", "Harga dicek tanggal"], ["วัตถุดิบ", "ผู้ขาย", "ราคาต่อแพ็ก", "ปริมาณต่อแพ็ก", "หน่วย", "ราคาต่อหน่วย", "วันที่เช็กราคา"])[l])
    for i in range(NI):
        r, d = FIRST + i, ING[i] if i < len(ING) else None
        s.put(f"A{r}", d[0] if d else None, "text")
        s.put(f"B{r}", None, "text")
        s.put(f"C{r}", d[1] if d else None, "money")
        s.put(f"D{r}", d[2] if d else None, "num")
        s.put(f"E{r}", units[d[3]] if d else None, "text")
        s.put(f"F{r}", d[1] / d[2] if d else "", "cunit", f'IF(OR(C{r}="",D{r}="",D{r}=0),"",C{r}/D{r})')
        s.put(f"G{r}", None, "date")
    s.options(f"E{FIRST}:E{ilast}", units)
    names, us, ps = (f"'{n_ing}'!${c}${FIRST}:${c}${ilast}" for c in "AEF")

    labels = tr(["Nom du plat", "Nombre de portions", "Emballage par portion", "Objectif de coût matière", "Taux de TVA", "Prix à la carte (TTC)", "Coût des ingrédients", "Coût par portion", "Prix conseillé HT", "Prix conseillé TTC", "Coût matière à votre prix", "Marge brute par portion (HT)"],
                ["Dish name", "Number of portions", "Packaging per portion", "Target food cost", "Tax rate (GST, VAT)", "Menu price (incl. tax)", "Cost of the ingredients", "Cost per portion", "Suggested price ex tax", "Suggested price incl. tax", "Food cost at your price", "Gross margin per portion (ex tax)"],
                ["Nama menu", "Jumlah porsi", "Kemasan per porsi", "Target HPP (food cost)", "Pajak dalam harga jual", "Harga jual di menu", "Total biaya bahan", "HPP per porsi", "Saran harga sebelum pajak", "Saran harga jual", "Food cost di harga Anda", "Laba kotor per porsi"],
                ["ชื่อเมนู", "จำนวนที่เสิร์ฟ", "บรรจุภัณฑ์ต่อที่", "เป้าหมายต้นทุนอาหาร", "อัตราภาษีมูลค่าเพิ่ม", "ราคาขาย (รวมภาษี)", "ต้นทุนวัตถุดิบรวม", "ต้นทุนต่อที่", "ราคาแนะนำก่อนภาษี", "ราคาแนะนำรวมภาษี", "ต้นทุนอาหารตามราคาของคุณ", "กำไรขั้นต้นต่อที่ (ก่อนภาษี)"])[l]
    rhead = tr(["Ingrédient", "Quantité", "Unité", "Perte (épluchage, parage)", "Coût"], ["Ingredient", "Quantity", "Unit", "Trim loss", "Cost"], ["Bahan", "Takaran", "Satuan", "Susut", "Biaya"], ["วัตถุดิบ", "ปริมาณ", "หน่วย", "ส่วนที่ตัดทิ้ง", "ต้นทุน"])[l]
    recipes, shown, res = [], [], None
    for k in range(1, NR + 1):
        g = Sheet(f"{n_rec} {k}", tr("Fiche technique", "Recipe costing sheet", "Hitungan HPP resep", "ใบคำนวณต้นทุนสูตร")[l], WHITE[l], [32, 12, 10, 16, 14, 3, 36, 26])
        g.head(rhead)
        total = 0
        for i in range(LINES):
            r = FIRST + i
            d = REC[i] if k == 1 and i < len(REC) else None
            c = None
            if d:
                ing = ING[d[0]]
                c = d[1] / (1 - d[2]) * ing[1] / ing[2]
                total += c
                shown.append([ing[0], str(d[1]), units[ing[3]], pct(d[2], l) if d[2] else "", money(c, l)])
            g.put(f"A{r}", ING[d[0]][0] if d else None, "text")
            g.put(f"B{r}", d[1] if d else None, "num")
            g.put(f"C{r}", units[ING[d[0]][3]] if d else "", "ctext", f'IF($A{r}="","",IFERROR(INDEX({us},MATCH($A{r},{names},0)),"?"))')
            g.put(f"D{r}", (d[2] or None) if d else None, "pct")
            g.put(f"E{r}", c if d else "", "cmoney", f'IF($A{r}="","",IFERROR(B{r}/(1-D{r})*INDEX({ps},MATCH($A{r},{names},0)),0))')
        g.options(f"A{FIRST}:A{rlast}", names)
        ins = [(dish, "text"), (portions, "num"), (pack or None, "money"), (target, "pct"), (tax, "pct"), (price, "money")] if k == 1 else [(None, "text"), (None, "num"), (None, "money"), (target, "pct"), (tax, "pct"), (None, "money")]
        g.put("G4", tr("À remplir", "Fill in", "Isi di sini", "กรอก")[l], "head")
        g.put("H4", None, "head")
        for i, (v, st) in enumerate(ins):
            g.put(f"G{5 + i}", labels[i], "ctext")
            g.put(f"H{5 + i}", v, st)
        g.put("G11", tr("Résultat", "Result", "Hasil", "ผลลัพธ์")[l], "head")
        g.put("H11", None, "head")
        if k == 1:
            per = total / portions + pack
            net = price / (1 + tax)
            res = [total, per, per / target, per / target * (1 + tax), per / net, net - per]
        vals = res if k == 1 else [""] * 6
        fs = [f'IF(COUNTA(A{FIRST}:A{rlast})=0,"",SUM(E{FIRST}:E{rlast}))', 'IF(OR(H12="",H6=""),"",H12/H6+H7)', 'IF(OR(H13="",H8=""),"",H13/H8)', 'IF(H14="","",H14*(1+H9))',
              'IF(OR(H13="",H10=""),"",H13/(H10/(1+H9)))', 'IF(OR(H13="",H10=""),"",H10/(1+H9)-H13)']
        for i, (v, f) in enumerate(zip(vals, fs)):
            g.put(f"G{12 + i}", labels[6 + i], "ctext")
            g.put(f"H{12 + i}", v, "cpct" if i == 4 else "cmoney", f)
        g.colour("H16", 'AND(H16<>"",H16>H8)', RED)
        g.colour("H16", 'AND(H16<>"",H16<=H8)', GREEN)
        recipes.append(g)

    m = Sheet(n_sum, tr("Vos plats, côte à côte", "Your dishes, side by side", "Semua menu berdampingan", "เทียบทุกเมนู")[l], tr("Lu dans les fiches. Rien à remplir ici.", "Read from the recipe sheets. Nothing to fill in here.", "Dibaca dari sheet resep. Tidak ada yang perlu diisi.", "ดึงจากหน้าสูตร ไม่ต้องกรอกอะไรที่นี่")[l], [34, 16, 16, 16, 18, 18])
    m.head(tr(["Plat", "Coût par portion", "Prix à la carte", "Coût matière", "Marge brute", "Verdict"], ["Dish", "Cost per portion", "Menu price", "Food cost", "Gross margin", "Verdict"], ["Menu", "HPP per porsi", "Harga jual", "Food cost", "Laba kotor", "Status"], ["เมนู", "ต้นทุนต่อที่", "ราคาขาย", "ต้นทุนอาหาร", "กำไรขั้นต้น", "ผล"])[l])
    ok, high = tr(("Dans l'objectif", "Trop élevé"), ("On target", "Too high"), ("Sesuai target", "Terlalu tinggi"), ("ตามเป้า", "สูงเกินไป"))[l]
    for k in range(1, NR + 1):
        r, ref = FIRST + k - 1, f"'{n_rec} {k}'!"
        v = [dish, res[1], price, res[4], res[5], high if res[4] > target else ok] if k == 1 else [""] * 6
        for c, src, st, x in zip("ABCDE", ("H5", "H13", "H10", "H16", "H17"), ("ctext", "cmoney", "cmoney", "cpct", "cmoney"), v):
            m.put(f"{c}{r}", x, st, f'IF({ref}{src}="","",{ref}{src})')
        m.put(f"F{r}", v[5], "ctext", f'IF(D{r}="","",IF(D{r}>{ref}H8,"{high}","{ok}"))')
    m.colour(f"F{FIRST}:F{FIRST + NR - 1}", f'$F{FIRST}="{high}"', RED)
    m.colour(f"F{FIRST}:F{FIRST + NR - 1}", f'$F{FIRST}="{ok}"', GREEN)
    lines = tr(["Saisissez chaque ingrédient une seule fois dans la feuille Ingrédients : prix du colis, contenu et unité. Un kilo s'écrit 1000 g, un litre 1000 ml.", "Dans une fiche, choisissez l'ingrédient dans la liste et tapez la quantité dans la même unité.", "La perte sert à l'épluchage et au parage : 10 % de perte signifie qu'il faut acheter plus que ce que vous servez.", "Indiquez les portions, la TVA et votre prix à la carte. Le coût matière devient rouge au-dessus de votre objectif.", "Quand un fournisseur change son prix, corrigez-le dans Ingrédients : toutes les fiches suivent."],
               ["Enter each ingredient once on the Ingredients sheet: pack price, what the pack contains and the unit. A kilo is 1000 g, a litre is 1000 ml.", "On a recipe sheet, choose the ingredient from the list and type the quantity in the same unit.", "Trim loss covers peeling and trimming: 10% means you must buy more than you serve.", "Enter the portions, the tax rate and your menu price. Food cost turns red above your target.", "When a supplier changes a price, correct it on Ingredients: every recipe follows."],
               ["Isi setiap bahan satu kali di sheet Bahan: harga kemasan, isi, dan satuan. Satu kilo ditulis 1000 g, satu liter 1000 ml.", "Di sheet resep, pilih bahan dari daftar lalu ketik takarannya dengan satuan yang sama.", "Susut dipakai untuk bahan yang dikupas atau dibuang sebagian: 10% berarti Anda harus membeli lebih banyak dari yang disajikan.", "Isi jumlah porsi dan harga jual. Isi pajak hanya kalau harga di menu sudah termasuk pajak, kalau tidak biarkan 0%.", "Saat harga pemasok naik, ubah di sheet Bahan: semua resep ikut berubah."],
               ["กรอกวัตถุดิบแต่ละอย่างครั้งเดียวในหน้าวัตถุดิบ: ราคาต่อแพ็ก ปริมาณต่อแพ็ก และหน่วย หนึ่งกิโลกรัมคือ 1000 g หนึ่งลิตรคือ 1000 ml", "ในหน้าสูตร เลือกวัตถุดิบจากรายการ แล้วพิมพ์ปริมาณในหน่วยเดียวกัน", "ส่วนที่ตัดทิ้งใช้กับการปอกและตัดแต่ง: 10% หมายความว่าต้องซื้อมากกว่าที่เสิร์ฟ", "กรอกจำนวนที่เสิร์ฟ อัตราภาษี และราคาขาย ต้นทุนอาหารจะเป็นสีแดงเมื่อเกินเป้า", "เมื่อผู้ขายเปลี่ยนราคา แก้ที่หน้าวัตถุดิบ ทุกสูตรจะเปลี่ยนตาม"])[l]
    file = f"{slug}.xlsx"
    save(file, [s, *recipes, m, help_sheet(l, lines, slug)])
    shown.append([labels[7], "", "", "", money(res[1], l)])
    shown.append([labels[10], "", "", "", pct(res[4], l)])
    preview(slug, file, [n_ing, f"{n_rec} 1 – {NR}", n_sum, HELP[l]], dish, rhead, shown)


# ── 2. Temperature log ──────────────────────────────────────────────────────
TEMP_SLUG = tr("releve-temperature-frigo", "temperature-log-sheet", "form-suhu-kulkas", "temperature-log-sheet-th")
MONTHS = tr("Janvier Février Mars Avril Mai Juin Juillet Août Septembre Octobre Novembre Décembre".split(), "January February March April May June July August September October November December".split(),
            "Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember".split(), "มกราคม กุมภาพันธ์ มีนาคม เมษายน พฤษภาคม มิถุนายน กรกฎาคม สิงหาคม กันยายน ตุลาคม พฤศจิกายน ธันวาคม".split())
AMPM = tr(("Matin", "Soir"), ("AM", "PM"), ("Pagi", "Sore"), ("เช้า", "เย็น"))


def temperatures(l):
    slug = TEMP_SLUG[l]
    n_eq, n_act, n_sum = tr("Appareils", "Equipment", "Alat", "อุปกรณ์")[l], tr("Actions", "Actions", "Tindakan", "การแก้ไข")[l], tr("Synthèse", "Summary", "Ringkasan", "สรุป")[l]
    EQ = tr([("Frigo viandes", 4), ("Frigo poissons", 2), ("Congélateur", -18)], [("Main fridge", 5), ("Display fridge", 5), ("Freezer", -18)], [("Kulkas dapur", 4), ("Showcase", 4), ("Freezer", -18)], [("ตู้เย็นครัว", 5), ("ตู้แช่หน้าร้าน", 5), ("ตู้แช่แข็ง", -18)])[l]
    N = 8
    e = Sheet(n_eq, tr("Vos frigos et congélateurs", "Your fridges and freezers", "Kulkas dan freezer Anda", "ตู้เย็นและตู้แช่แข็งของคุณ")[l], WHITE[l], [34, 22, 44, 3, 18, 12])
    e.head(tr(["Appareil", "Température maximale (°C)", "Ce qu'il contient"], ["Equipment", "Highest temperature allowed (°C)", "What it holds"], ["Alat", "Suhu maksimal (°C)", "Isi"], ["อุปกรณ์", "อุณหภูมิสูงสุด (°C)", "เก็บอะไร"])[l])
    e.put("E4", tr("Année", "Year", "Tahun", "ปี (ค.ศ.)")[l], "head")
    e.put("E5", YEAR, "num")
    for i in range(N):
        d = EQ[i] if i < len(EQ) else (None, None)
        e.put(f"A{FIRST + i}", d[0], "text")
        e.put(f"B{FIRST + i}", d[1], "num")
        e.put(f"C{FIRST + i}", None, "text")
    ex = {(1, 1): (3, 4), (1, 2): (2, 2), (1, 3): (-19, -18), (2, 1): (3, 6), (2, 2): (1, 2), (2, 3): (-20, -19)}
    if l != "fr":
        ex = {(1, 1): (3, 4), (1, 2): (4, 4), (1, 3): (-19, -18), (2, 1): (3, 7), (2, 2): (4, 3), (2, 3): (-20, -19)}
    sheets, prow = [], []
    for mth in range(1, 13):
        days = calendar.monthrange(YEAR, mth)[1]
        s = Sheet(MONTHS[l][mth - 1], f"{tr('Relevé de température', 'Temperature log', 'Catatan suhu', 'บันทึกอุณหภูมิ')[l]} · {MONTHS[l][mth - 1]}", tr("Notez la température lue, matin et soir. Une case rouge dépasse la limite de l'appareil : agissez et notez-le dans Actions.", "Write the temperature you read, morning and evening. A red cell is above the limit: act and record it on Actions.", "Tulis suhu yang terbaca, pagi dan sore. Sel merah berarti di atas batas: tangani dan catat di sheet Tindakan.", "จดอุณหภูมิที่อ่านได้ เช้าและเย็น ช่องสีแดงคือเกินกำหนด ให้แก้ไขและจดในหน้าการแก้ไข")[l], [12] + [9] * 16 + [12])
        s.put("A3", D(YEAR, mth, 1), "cdate", f"DATE('{n_eq}'!$E$5,{mth},1)")
        s.put("A4", tr("Date", "Date", "Tanggal", "วันที่")[l], "head")
        s.put("R4", tr("Initiales", "Initials", "Paraf", "ลงชื่อ")[l], "head")
        s.heights[3], s.heights[4] = 32, 20
        s.put("A37", tr("Maximum", "Highest", "Maksimal", "สูงสุด")[l], "ctext")
        s.put("A38", tr("Trop chaud", "Too warm", "Terlalu panas", "เกินกำหนด")[l], "ctext")
        for i in range(31):
            r = FIRST + i
            s.put(f"A{r}", D(YEAR, mth, i + 1) if i < days else "", "cdate", f'IF({i}<DAY(EOMONTH($A$3,0)),$A$3+{i},"")')
            s.put(f"R{r}", None, "text")
        for i in range(N):
            for h in (0, 1):
                c = L(1 + 2 * i + h)
                d = EQ[i] if i < len(EQ) else ("", "")
                er = FIRST + i
                s.put(f"{c}3", d[0], "chead", f"IF('{n_eq}'!$A${er}=\"\",\"\",'{n_eq}'!$A${er})")
                s.put(f"{c}4", AMPM[l][h], "head")
                bad = 0
                for k in range(31):
                    v = ex.get((k + 1, i + 1), (None, None))[h] if mth == 1 else None
                    bad += v is not None and v > d[1]
                    s.put(f"{c}{FIRST + k}", v, "num")
                s.put(f"{c}37", d[1], "cnum", f"IF('{n_eq}'!$B${er}=\"\",\"\",'{n_eq}'!$B${er})")
                s.put(f"{c}38", bad, "cnum", f'IF({c}37="",0,COUNTIF({c}5:{c}35,">"&{c}37))')
        s.colour("B5:Q35", 'AND(ISNUMBER(B5),ISNUMBER(B$37),B5>B$37)', RED)
        sheets.append(s)
    a = Sheet(n_act, tr("Que faire quand c'est trop chaud", "What you did when it was too warm", "Yang dilakukan saat suhu terlalu tinggi", "สิ่งที่ทำเมื่ออุณหภูมิสูงเกินไป")[l], tr("Une ligne par problème : c'est ce qu'un contrôleur demande à voir.", "One line per problem: this is what an inspector asks to see.", "Satu baris per masalah: ini yang akan ditanyakan petugas.", "หนึ่งแถวต่อหนึ่งปัญหา เจ้าหน้าที่มักขอดูส่วนนี้")[l], [13, 24, 14, 36, 40, 26, 12])
    a.head(tr(["Date", "Appareil", "Température", "Cause trouvée", "Action faite", "Produits jetés", "Par"], ["Date", "Equipment", "Reading", "Cause found", "What was done", "Food thrown away", "By"], ["Tanggal", "Alat", "Suhu", "Penyebab", "Tindakan", "Bahan dibuang", "Oleh"], ["วันที่", "อุปกรณ์", "อุณหภูมิ", "สาเหตุ", "สิ่งที่ทำ", "ของที่ทิ้ง", "โดย"])[l])
    act = tr(("Porte mal fermée", "Porte refermée, température revérifiée après une heure"), ("Door left open", "Door closed, checked again after one hour"), ("Pintu tidak rapat", "Pintu ditutup, suhu dicek lagi satu jam kemudian"), ("ปิดประตูไม่สนิท", "ปิดประตู แล้ววัดซ้ำหลังหนึ่งชั่วโมง"))[l]
    for i in range(200):
        d = (D(YEAR, 1, 2), EQ[0][0], ex[(2, 1)][1], *act, None, None) if i == 0 else (None,) * 7
        for c, k in enumerate(["date", "text", "num", "text", "text", "text", "text"]):
            a.put(f"{L(c)}{FIRST + i}", d[c], k)
    a.options(f"B{FIRST}:B{FIRST + 199}", f"'{n_eq}'!$A${FIRST}:$A${FIRST + N - 1}")
    m = Sheet(n_sum, tr("L'année en un coup d'œil", "The year at a glance", "Setahun dalam satu halaman", "ภาพรวมทั้งปี")[l], tr("Se calcule tout seul.", "Calculated for you.", "Dihitung otomatis.", "คำนวณให้เอง")[l], [18, 18, 18, 18])
    m.head(tr(["Mois", "Relevés faits", "Relevés attendus", "Trop chaud"], ["Month", "Readings done", "Readings expected", "Too warm"], ["Bulan", "Sudah dicatat", "Seharusnya", "Terlalu panas"], ["เดือน", "จดแล้ว", "ควรจด", "เกินกำหนด"])[l])
    for mth in range(1, 13):
        r, ref = FIRST + mth - 1, f"'{MONTHS[l][mth - 1]}'!"
        m.put(f"A{r}", MONTHS[l][mth - 1], "ctext")
        m.put(f"B{r}", 12 if mth == 1 else 0, "cnum", f"COUNT({ref}B5:Q35)")
        m.put(f"C{r}", len(EQ) * 2 * calendar.monthrange(YEAR, mth)[1], "cnum", f"COUNTA('{n_eq}'!$A${FIRST}:$A${FIRST + N - 1})*2*DAY(EOMONTH({ref}$A$3,0))")
        m.put(f"D{r}", 1 if mth == 1 else 0, "cnum", f"SUM({ref}B38:Q38)")
    m.colour(f"D{FIRST}:D{FIRST + 11}", f"$D{FIRST}>0", RED)
    lines = tr(["Listez vos appareils et la température maximale de chacun, selon ce qu'il contient. Les valeurs d'exemple sont à vérifier avec votre plan de maîtrise sanitaire.", "Choisissez l'année dans la feuille Appareils : les douze mois suivent.", "Relevez la température deux fois par jour, avant l'ouverture et avant la fermeture. Tapez -18 pour un congélateur, sans le signe °C.", "Une case rouge ? Cherchez la cause, agissez, puis notez-le dans la feuille Actions.", "Pour afficher la fiche sur le frigo, imprimez le mois en paysage ou utilisez la version PDF."],
               ["List your equipment and the highest temperature allowed for each one. The example values must be checked against your own food safety program.", "Set the year on the Equipment sheet: the twelve months follow.", "Read the temperature twice a day, before opening and before closing. Type -18 for a freezer, without °C.", "A red cell? Find the cause, act, then record it on the Actions sheet.", "To hang the sheet on the fridge, print the month in landscape or use the PDF version."],
               ["Tulis alat Anda dan suhu maksimal masing-masing. Nilai contoh perlu dicocokkan dengan aturan dinas kesehatan setempat.", "Ubah tahun di sheet Alat: dua belas bulan akan mengikuti.", "Baca suhu dua kali sehari, sebelum buka dan sebelum tutup. Untuk freezer ketik -18, tanpa °C.", "Ada sel merah? Cari penyebabnya, tangani, lalu catat di sheet Tindakan.", "Untuk ditempel di kulkas, cetak bulan itu dengan posisi landscape atau pakai versi PDF."],
               ["ใส่รายชื่ออุปกรณ์และอุณหภูมิสูงสุดของแต่ละเครื่อง ค่าตัวอย่างต้องตรวจสอบกับข้อกำหนดของหน่วยงานในพื้นที่ของคุณ", "ตั้งปีในหน้าอุปกรณ์ แล้วทั้งสิบสองเดือนจะเปลี่ยนตาม", "อ่านอุณหภูมิวันละสองครั้ง ก่อนเปิดร้านและก่อนปิดร้าน ตู้แช่แข็งให้พิมพ์ -18 โดยไม่ต้องใส่ °C", "เจอช่องสีแดงให้หาสาเหตุ แก้ไข แล้วจดในหน้าการแก้ไข", "ถ้าจะติดไว้ที่ตู้เย็น ให้พิมพ์หน้าของเดือนนั้นแนวนอน หรือใช้ไฟล์ PDF"])[l]
    file = f"{slug}.xlsx"
    save(file, [e, *sheets, a, m, help_sheet(l, lines, slug)])
    head = [tr("Date", "Date", "Tanggal", "วันที่")[l]] + [f"{n} · {AMPM[l][h]}" for n, _ in EQ for h in (0, 1)]
    for day in (1, 2):
        prow.append([f"{day:02d}/01/{YEAR}"] + [str(ex[(day, i)][h]).replace("-", "\u2212") for i in (1, 2, 3) for h in (0, 1)])
    prow.append([tr("Maximum", "Highest", "Maksimal", "สูงสุด")[l]] + [str(m_).replace("-", "\u2212") for _, m_ in EQ for _h in (0, 1)])
    preview(slug, file, [n_eq, f"{MONTHS[l][0]} – {MONTHS[l][11]}", n_act, n_sum, HELP[l]], f"{MONTHS[l][0]} {YEAR}", head, prow, f"{slug}.pdf")


# ── 3. Cleaning plan ────────────────────────────────────────────────────────
CLEAN_SLUG = tr("plan-de-nettoyage-cuisine", "kitchen-cleaning-schedule", "jadwal-kebersihan-dapur", "kitchen-cleaning-schedule-th")
FREQ = tr(["Après chaque service", "Chaque jour", "Chaque semaine", "Chaque mois"], ["After each service", "Daily", "Weekly", "Monthly"], ["Setiap selesai pakai", "Harian", "Mingguan", "Bulanan"], ["หลังใช้ทุกครั้ง", "ทุกวัน", "ทุกสัปดาห์", "ทุกเดือน"])
WASH = tr("Laver, rincer, désinfecter, rincer", "Wash, rinse, sanitise, air dry", "Cuci, bilas, sanitasi, keringkan", "ล้างด้วยน้ำยา ล้างน้ำสะอาด ฆ่าเชื้อ ผึ่งให้แห้ง")
TASKS = {
    "fr": [("Plans de travail", 0, WASH["fr"]), ("Planches et couteaux", 0, WASH["fr"]), ("Trancheuse, batteur, mixeur", 0, "Débrancher, démonter, laver, désinfecter"), ("Piano, plaques, four (extérieur)", 1, "Dégraisser, rincer"), ("Sols de cuisine", 1, "Balayer, laver, laisser sécher"), ("Éviers et robinets", 1, "Laver, désinfecter"), ("Poignées, interrupteurs", 1, "Désinfecter"), ("Poubelles", 1, "Vider, laver, désinfecter"), ("Lave-mains", 1, "Laver, remettre savon et essuie-mains"), ("Toilettes", 1, "Laver, désinfecter"), ("Frigos (intérieur, joints)", 2, "Vider, laver, désinfecter, rincer"), ("Four (intérieur)", 2, "Dégraisser, rincer"), ("Filtres de hotte", 2, "Dégraisser, rincer, sécher"), ("Étagères de réserve", 2, "Vider, laver, sécher"), ("Machine à café, broyeur", 1, "Suivre la notice du fabricant"), ("Congélateur", 3, "Dégivrer, laver, désinfecter"), ("Murs, portes, plafonds", 3, "Laver, rincer"), ("Siphons de sol", 2, "Démonter, brosser, désinfecter")],
    "en": [("Benches and prep surfaces", 0, WASH["en"]), ("Chopping boards and knives", 0, WASH["en"]), ("Slicer, mixer, blender", 0, "Unplug, take apart, wash, sanitise"), ("Stove, hot plates, oven (outside)", 1, "Degrease, rinse"), ("Kitchen floor", 1, "Sweep, mop, let dry"), ("Sinks and taps", 1, "Wash, sanitise"), ("Handles and switches", 1, "Sanitise"), ("Bins", 1, "Empty, wash, sanitise"), ("Hand basin", 1, "Wash, refill soap and paper towel"), ("Toilets", 1, "Wash, sanitise"), ("Coffee machine and grinder", 1, "Follow the maker's instructions"), ("Fridges (inside, seals)", 2, "Empty, wash, sanitise, dry"), ("Oven (inside)", 2, "Degrease, rinse"), ("Hood filters", 2, "Degrease, rinse, dry"), ("Dry store shelves", 2, "Empty, wash, dry"), ("Floor drains", 2, "Lift, scrub, sanitise"), ("Freezer", 3, "Defrost, wash, sanitise"), ("Walls, doors, ceiling", 3, "Wash, rinse")],
    "id": [("Meja kerja", 0, WASH["id"]), ("Talenan dan pisau", 0, WASH["id"]), ("Blender, mixer, slicer", 0, "Cabut listrik, bongkar, cuci, sanitasi"), ("Kompor dan oven (luar)", 1, "Bersihkan lemak, bilas"), ("Lantai dapur", 1, "Sapu, pel, keringkan"), ("Bak cuci dan keran", 1, "Cuci, sanitasi"), ("Gagang pintu dan saklar", 1, "Sanitasi"), ("Tempat sampah", 1, "Kosongkan, cuci, sanitasi"), ("Wastafel cuci tangan", 1, "Cuci, isi sabun dan tisu"), ("Toilet", 1, "Cuci, sanitasi"), ("Mesin kopi dan grinder", 1, "Ikuti buku panduan mesin"), ("Kulkas (dalam, karet pintu)", 2, "Kosongkan, cuci, sanitasi, keringkan"), ("Oven (dalam)", 2, "Bersihkan lemak, bilas"), ("Filter exhaust hood", 2, "Bersihkan lemak, bilas, keringkan"), ("Rak gudang kering", 2, "Kosongkan, cuci, keringkan"), ("Saluran air lantai", 2, "Buka, sikat, sanitasi"), ("Freezer", 3, "Cairkan es, cuci, sanitasi"), ("Dinding, pintu, plafon", 3, "Cuci, bilas")],
    "th": [("โต๊ะเตรียมอาหาร", 0, WASH["th"]), ("เขียงและมีด", 0, WASH["th"]), ("เครื่องสไลซ์ เครื่องปั่น เครื่องผสม", 0, "ถอดปลั๊ก แยกชิ้นส่วน ล้าง ฆ่าเชื้อ"), ("เตาและเตาอบ (ด้านนอก)", 1, "ขจัดคราบมัน ล้างน้ำ"), ("พื้นครัว", 1, "กวาด ถู ปล่อยให้แห้ง"), ("อ่างล้างและก๊อกน้ำ", 1, "ล้าง ฆ่าเชื้อ"), ("มือจับประตูและสวิตช์", 1, "ฆ่าเชื้อ"), ("ถังขยะ", 1, "เททิ้ง ล้าง ฆ่าเชื้อ"), ("อ่างล้างมือ", 1, "ล้าง เติมสบู่และกระดาษเช็ดมือ"), ("ห้องน้ำ", 1, "ล้าง ฆ่าเชื้อ"), ("เครื่องชงกาแฟและเครื่องบด", 1, "ทำตามคู่มือของเครื่อง"), ("ตู้เย็น (ด้านในและขอบยาง)", 2, "นำของออก ล้าง ฆ่าเชื้อ เช็ดแห้ง"), ("เตาอบ (ด้านใน)", 2, "ขจัดคราบมัน ล้างน้ำ"), ("แผ่นกรองเครื่องดูดควัน", 2, "ขจัดคราบมัน ล้าง ผึ่งแห้ง"), ("ชั้นวางของแห้ง", 2, "นำของออก ล้าง เช็ดแห้ง"), ("ท่อระบายน้ำที่พื้น", 2, "เปิด ขัด ฆ่าเชื้อ"), ("ตู้แช่แข็ง", 3, "ละลายน้ำแข็ง ล้าง ฆ่าเชื้อ"), ("ผนัง ประตู เพดาน", 3, "ล้างด้วยน้ำยา ล้างน้ำสะอาด")],
}
DAYS = tr("Lun Mar Mer Jeu Ven Sam Dim".split(), "Mon Tue Wed Thu Fri Sat Sun".split(), "Sen Sel Rab Kam Jum Sab Min".split(), "จ. อ. พ. พฤ. ศ. ส. อา.".split())


def cleaning(l):
    slug, tasks, fq = CLEAN_SLUG[l], TASKS[l], FREQ[l]
    n_plan, n_week, n_mon = tr("Plan", "Plan", "Jadwal", "แผน")[l], tr("Semaine", "Week", "Minggu", "สัปดาห์")[l], tr("Mensuel", "Monthly", "Bulanan", "รายเดือน")[l]
    N = 60
    last = FIRST + N - 1
    p = Sheet(n_plan, tr("Plan de nettoyage et de désinfection", "Kitchen cleaning schedule", "Jadwal kebersihan dapur", "แผนทำความสะอาดครัว")[l], WHITE[l], [36, 24, 30, 42, 20])
    phead = tr(["Zone ou matériel", "Fréquence", "Produit et dosage", "Méthode", "Responsable"], ["Area or equipment", "How often", "Product and dilution", "Method", "Who"], ["Area atau alat", "Frekuensi", "Produk dan takaran", "Cara", "Penanggung jawab"], ["พื้นที่หรืออุปกรณ์", "ความถี่", "น้ำยาและอัตราส่วน", "วิธีทำ", "ผู้รับผิดชอบ"])[l]
    p.head(phead)
    for i in range(N):
        d = tasks[i] if i < len(tasks) else None
        for c, v in zip("ABCDE", (d[0], fq[d[1]], None, d[2], None) if d else (None,) * 5):
            p.put(f"{c}{FIRST + i}", v, "text")
    p.options(f"B{FIRST}:B{last}", fq)
    todo, done, blank = tr(("À faire", "Fait"), ("To do", "Done"), ("Belum", "Selesai"), ("ยังไม่ครบ", "ครบแล้ว"))[l] + ("",)
    weeks = []
    for k in range(1, 6):
        w = Sheet(f"{n_week} {k}", f"{tr('Semaine', 'Week', 'Minggu ke-', 'สัปดาห์ที่')[l]} {k}".replace("- ", "-"), tr("Mettez vos initiales dans la case du jour. Les tâches viennent de la feuille Plan.", "Write your initials in the day's cell. Tasks come from the Plan sheet.", "Tulis paraf di kolom hari. Daftar tugas diambil dari sheet Jadwal.", "ลงชื่อย่อในช่องของวันนั้น รายการงานดึงมาจากหน้าแผน")[l], [36, 24] + [8] * 7 + [10, 12, 14])
        w.head(phead[:2] + DAYS[l] + tr(["Fait", "Attendu", "État"], ["Done", "Expected", "Status"], ["Jumlah", "Target", "Status"], ["ทำแล้ว", "ควรทำ", "สถานะ"])[l])
        for i in range(N):
            r, d = FIRST + i, tasks[i] if i < len(tasks) else None
            want = "" if not d else 7 if d[1] < 2 else 1 if d[1] == 2 else 0
            w.put(f"A{r}", d[0] if d else "", "ctext", f"IF('{n_plan}'!A{r}=\"\",\"\",'{n_plan}'!A{r})")
            w.put(f"B{r}", fq[d[1]] if d else "", "ctext", f"IF('{n_plan}'!B{r}=\"\",\"\",'{n_plan}'!B{r})")
            for c in "CDEFGHI":
                w.put(f"{c}{r}", None, "text")
            w.put(f"J{r}", 0 if d else "", "cnum", f'IF(A{r}="","",COUNTA(C{r}:I{r}))')
            w.put(f"K{r}", want, "cnum", f'IF(A{r}="","",IF(OR(B{r}="{fq[0]}",B{r}="{fq[1]}"),7,IF(B{r}="{fq[2]}",1,0)))')
            w.put(f"L{r}", "" if not want else todo, "ctext", f'IF(OR(A{r}="",K{r}=0),"",IF(J{r}>=K{r},"{done}","{todo}"))')
        w.colour(f"L{FIRST}:L{last}", f'$L{FIRST}="{done}"', GREEN)
        w.colour(f"L{FIRST}:L{last}", f'$L{FIRST}="{todo}"', AMBER)
        weeks.append(w)
    mo = Sheet(n_mon, tr("Tâches du mois", "Monthly tasks", "Tugas bulanan", "งานรายเดือน")[l], tr("Notez la date et les initiales quand c'est fait.", "Write the date and initials when it is done.", "Tulis tanggal dan paraf saat selesai.", "จดวันที่และลงชื่อเมื่อทำเสร็จ")[l], [40, 16, 16, 44])
    mo.head(tr(["Tâche", "Fait le", "Par", "Remarque"], ["Task", "Done on", "By", "Note"], ["Tugas", "Selesai tanggal", "Oleh", "Catatan"], ["งาน", "ทำเมื่อ", "โดย", "หมายเหตุ"])[l])
    monthly = [t[0] for t in tasks if t[1] == 3]
    for i in range(30):
        for c, v, k in zip("ABCD", (monthly[i] if i < len(monthly) else None, None, None, None), ("text", "date", "text", "text")):
            mo.put(f"{c}{FIRST + i}", v, k)
    lines = tr(["Adaptez la feuille Plan à votre cuisine : ajoutez ou retirez des lignes, et choisissez la fréquence dans la liste.", "Recopiez le produit, le dosage et le temps de contact depuis l'étiquette du produit que vous achetez.", "Donnez un nom à chaque tâche. Une tâche pour tout le monde n'est faite par personne.", "Chaque semaine, on met ses initiales dans la case du jour. L'état passe à Fait quand le compte est bon.", "En fin de mois, gardez une copie du fichier et effacez les initiales pour repartir."],
               ["Adapt the Plan sheet to your kitchen: add or remove lines, and choose how often from the list.", "Copy the product, dilution and contact time from the label of the product you buy.", "Give every task a name. A task for everybody is done by nobody.", "Each week, staff write their initials in the day's cell. Status turns to Done when the count is right.", "At the end of the month, keep a copy of the file and clear the initials to start again."],
               ["Sesuaikan sheet Jadwal dengan dapur Anda: tambah atau hapus baris, lalu pilih frekuensi dari daftar.", "Salin produk, takaran, dan waktu kontak dari label produk yang Anda beli.", "Beri nama untuk setiap tugas. Tugas untuk semua orang biasanya tidak dikerjakan siapa pun.", "Setiap minggu, staf menulis paraf di kolom hari. Status berubah menjadi Selesai saat jumlahnya cukup.", "Di akhir bulan, simpan salinan file lalu hapus paraf untuk mulai lagi."],
               ["ปรับหน้าแผนให้ตรงกับครัวของคุณ เพิ่มหรือลบแถว แล้วเลือกความถี่จากรายการ", "คัดลอกชื่อน้ำยา อัตราส่วน และเวลาที่ต้องทิ้งไว้จากฉลากของน้ำยาที่คุณซื้อ", "ระบุชื่อผู้รับผิดชอบทุกงาน งานที่เป็นของทุกคนมักไม่มีใครทำ", "ทุกสัปดาห์ให้พนักงานลงชื่อย่อในช่องของวัน สถานะจะเปลี่ยนเป็นครบแล้วเมื่อจำนวนครบ", "สิ้นเดือนเก็บสำเนาไฟล์ไว้ แล้วลบชื่อย่อเพื่อเริ่มใหม่"])[l]
    file = f"{slug}.xlsx"
    save(file, [p, *weeks, mo, help_sheet(l, lines, slug)])
    preview(slug, file, [n_plan, f"{n_week} 1 – 5", n_mon, HELP[l]], n_plan, [phead[0], phead[1], phead[3]], [[t[0], fq[t[1]], t[2]] for t in (tasks[0], tasks[1], tasks[4], tasks[7], tasks[12], tasks[-2])], f"{slug}.pdf")


# ── 4. Stock count ──────────────────────────────────────────────────────────
COUNT_SLUG = tr("inventaire-restaurant-excel", "restaurant-inventory-template", "template-stock-opname-cafe", "restaurant-inventory-template-th")


def stock(l):
    slug = COUNT_SLUG[l]
    n_c, n_sum = tr("Inventaire", "Stock count", "Stock opname", "นับสต็อก")[l], tr("Synthèse", "Summary", "Ringkasan", "สรุป")[l]
    cats = tr(["Viandes et poissons", "Fruits et légumes", "Produits laitiers", "Épicerie", "Boissons", "Emballages"], ["Meat and fish", "Fruit and vegetables", "Dairy", "Dry goods", "Drinks", "Packaging"], ["Daging dan ikan", "Sayur dan buah", "Susu dan telur", "Bahan kering", "Minuman", "Kemasan"], ["เนื้อสัตว์และปลา", "ผักและผลไม้", "นมและไข่", "ของแห้ง", "เครื่องดื่ม", "บรรจุภัณฑ์"])[l]
    # name, category, unit, unit cost, opening, bought, closing, minimum
    data = tr([("Filet de poulet", 0, "kg", 8.5, 6, 20, 5, 8), ("Tomates", 1, "kg", 2.4, 4, 15, 3, 5), ("Crème liquide", 2, "L", 3.5, 8, 24, 7, 6), ("Farine", 3, "kg", 0.9, 12, 25, 10, 10), ("Café en grains", 4, "kg", 16, 3, 10, 2, 4)],
              [("Chicken breast", 0, "kg", 12, 6, 20, 5, 8), ("Tomatoes", 1, "kg", 5, 4, 15, 3, 5), ("Milk", 2, "L", 2, 20, 90, 18, 15), ("Flour", 3, "kg", 1.8, 12, 25, 10, 10), ("Coffee beans", 4, "kg", 32, 5, 14, 3, 4)],
              [("Ayam fillet", 0, "kg", 55000, 6, 20, 5, 8), ("Tomat", 1, "kg", 15000, 4, 15, 3, 5), ("Susu UHT", 2, "L", 20000, 20, 90, 18, 15), ("Gula aren", 3, "kg", 40000, 5, 12, 4, 4), ("Biji kopi", 4, "kg", 280000, 5, 14, 3, 4)],
              [("อกไก่", 0, "kg", 90, 6, 20, 5, 8), ("มะเขือเทศ", 1, "kg", 45, 4, 15, 3, 5), ("นมสด", 2, "L", 48, 20, 90, 18, 15), ("แป้งสาลี", 3, "kg", 35, 12, 25, 10, 10), ("เมล็ดกาแฟ", 4, "kg", 480, 5, 14, 3, 4)])[l]
    sales = tr(1800, 3500, 24000000, 45000)[l]
    N = 400
    last = FIRST + N - 1
    s = Sheet(n_c, tr("Inventaire du stock", "Restaurant stock count", "Stock opname bahan baku", "นับสต็อกวัตถุดิบ")[l], WHITE[l], [30, 24, 9, 14, 13, 13, 13, 13, 13, 15, 15, 14])
    head = tr(["Produit", "Catégorie", "Unité", "Prix d'achat (HT)", "Stock de départ", "Achats", "Stock compté", "Stock minimum", "Consommé", "Valeur consommée", "Valeur en stock", "À commander"],
              ["Item", "Category", "Unit", "Unit cost (ex tax)", "Opening stock", "Purchases", "Closing count", "Minimum stock", "Used", "Value used", "Value in stock", "To order"],
              ["Barang", "Kategori", "Satuan", "Harga beli", "Stok awal", "Pembelian", "Stok fisik", "Stok minimum", "Terpakai", "Nilai terpakai", "Nilai stok", "Perlu dipesan"],
              ["รายการ", "หมวด", "หน่วย", "ราคาต่อหน่วย", "สต็อกต้นงวด", "ซื้อเข้า", "นับได้จริง", "สต็อกขั้นต่ำ", "ใช้ไป", "มูลค่าที่ใช้", "มูลค่าคงเหลือ", "ต้องสั่ง"])[l]
    s.head(head)
    out = []
    for i in range(N):
        r, d = FIRST + i, data[i] if i < len(data) else None
        vals = (d[0], cats[d[1]], *d[2:]) if d else (None,) * 8
        for c, v, k in zip("ABCDEFGH", vals, ("text", "text", "text", "money", "num", "num", "num", "num")):
            s.put(f"{c}{r}", v, k)
        if d:
            used = d[4] + d[5] - d[6]
            v = (used, used * d[3], d[6] * d[3], max(0, d[7] - d[6]))
            out.append([d[0], str(d[4]), str(d[5]), str(d[6]), str(used), money(v[1], l), str(v[3]) if v[3] else "0"])
        else:
            v = ("",) * 4
        w = lambda f: f'IF($A{r}="","",{f})'
        s.put(f"I{r}", v[0], "cnum", w(f"E{r}+F{r}-G{r}"))
        s.put(f"J{r}", v[1], "cmoney", w(f"I{r}*D{r}"))
        s.put(f"K{r}", v[2], "cmoney", w(f"G{r}*D{r}"))
        s.put(f"L{r}", v[3], "cnum", w(f"MAX(0,H{r}-G{r})"))
    s.options(f"B{FIRST}:B{last}", f"'{n_sum}'!$A${FIRST}:$A${FIRST + 9}")
    s.colour(f"L{FIRST}:L{last}", f"AND(ISNUMBER($L{FIRST}),$L{FIRST}>0)", AMBER)
    s.colour(f"I{FIRST}:I{last}", f"AND(ISNUMBER($I{FIRST}),$I{FIRST}<0)", RED)
    m = Sheet(n_sum, tr("Ce que la période vous a coûté", "What the period cost you", "Biaya bahan periode ini", "ต้นทุนของงวดนี้")[l], tr("Changez les catégories ici. Tapez vos ventes hors taxe en B17.", "Change the categories here. Type your sales excluding tax in B17.", "Ubah kategori di sini. Ketik omzet sebelum pajak di B17.", "เปลี่ยนชื่อหมวดได้ที่นี่ ใส่ยอดขายก่อนภาษีในช่อง B17")[l], [36, 18, 18], freeze=False)
    m.head(tr(["Catégorie", "Valeur consommée", "Valeur en stock"], ["Category", "Value used", "Value in stock"], ["Kategori", "Nilai terpakai", "Nilai stok"], ["หมวด", "มูลค่าที่ใช้", "มูลค่าคงเหลือ"])[l])
    B, J, K = (f"'{n_c}'!${c}${FIRST}:${c}${last}" for c in "BJK")
    val = lambda d: (d[4] + d[5] - d[6]) * d[3]
    for i in range(10):
        r, x = FIRST + i, cats[i] if i < len(cats) else None
        m.put(f"A{r}", x, "text")
        m.put(f"B{r}", sum(val(d) for d in data if d[1] == i) if x else "", "cmoney", f'IF($A{r}="","",SUMIFS({J},{B},$A{r}))')
        m.put(f"C{r}", sum(d[6] * d[3] for d in data if d[1] == i) if x else "", "cmoney", f'IF($A{r}="","",SUMIFS({K},{B},$A{r}))')
    tot, inv = sum(val(d) for d in data), sum(d[6] * d[3] for d in data)
    m.put("A15", "Total", "chead")
    m.put("B15", tot, "cmoney", f"SUM({J})")
    m.put("C15", inv, "cmoney", f"SUM({K})")
    m.put("A17", tr("Ventes de la période (HT)", "Sales of the period (ex tax)", "Omzet periode ini (sebelum pajak)", "ยอดขายของงวด (ก่อนภาษี)")[l], "ctext")
    m.put("B17", sales, "money")
    m.put("A18", tr("Coût matière réel", "Real food cost", "Food cost sebenarnya", "ต้นทุนอาหารจริง")[l], "ctext")
    m.put("B18", tot / sales, "cpct", 'IF(OR(B17="",B17=0),"",B15/B17)')
    lines = tr(["Comptez toujours au même moment : même jour, avant l'ouverture ou après la fermeture.", "Saisissez le stock de départ (le comptage précédent), les achats de la période et le stock compté.", "Le fichier calcule ce qui est parti : vendu, jeté ou offert. Un chiffre rouge et négatif signale une erreur de comptage ou une livraison oubliée.", "Tapez les ventes hors taxe dans Synthèse : vous obtenez le coût matière réel, à comparer à celui de vos fiches techniques.", "Pour la période suivante, copiez le stock compté dans le stock de départ et videz les achats."],
               ["Always count at the same moment: same day, before opening or after closing.", "Enter the opening stock (your last count), the purchases of the period and the closing count.", "The file works out what left: sold, wasted or given away. A red negative number means a counting mistake or a forgotten delivery.", "Type your sales excluding tax on Summary: you get your real food cost, to compare with your recipe sheets.", "For the next period, copy the closing count into the opening stock and clear the purchases."],
               ["Hitung selalu di waktu yang sama: hari yang sama, sebelum buka atau setelah tutup.", "Isi stok awal (hasil hitungan terakhir), pembelian selama periode, dan stok fisik.", "File menghitung bahan yang keluar: terjual, terbuang, atau diberikan. Angka merah negatif berarti salah hitung atau ada pembelian yang lupa dicatat.", "Ketik omzet sebelum pajak di sheet Ringkasan: Anda mendapat food cost sebenarnya untuk dibandingkan dengan HPP resep.", "Untuk periode berikutnya, salin stok fisik ke stok awal dan kosongkan pembelian."],
               ["นับในเวลาเดียวกันเสมอ วันเดิม ก่อนเปิดร้านหรือหลังปิดร้าน", "กรอกสต็อกต้นงวด (ผลนับครั้งก่อน) ของที่ซื้อเข้าในงวด และจำนวนที่นับได้จริง", "ไฟล์คำนวณของที่ออกไป ทั้งที่ขาย ทิ้ง หรือให้ฟรี ตัวเลขสีแดงติดลบแปลว่านับผิดหรือลืมบันทึกของเข้า", "ใส่ยอดขายก่อนภาษีในหน้าสรุป จะได้ต้นทุนอาหารจริงไว้เทียบกับใบสูตร", "งวดถัดไป ให้คัดลอกจำนวนที่นับได้ไปเป็นสต็อกต้นงวด แล้วลบช่องซื้อเข้า"])[l]
    file = f"{slug}.xlsx"
    save(file, [s, m, help_sheet(l, lines, slug)])
    preview(slug, file, [n_c, n_sum, HELP[l]], n_c, [head[i] for i in (0, 4, 5, 6, 8, 9, 11)], out)


# ── 5. Opening budget ───────────────────────────────────────────────────────
OPEN_SLUG = tr("business-plan-restaurant-excel", "cafe-start-up-costs", "modal-buka-cafe", "cafe-start-up-costs-th")


def opening(l):
    slug = OPEN_SLUG[l]
    n_b, n_f, n_s = tr("Budget", "Start-up costs", "Modal awal", "เงินลงทุน")[l], tr("Prévisionnel", "Forecast", "Proyeksi", "ประมาณการ")[l], tr("Synthèse", "Summary", "Ringkasan", "สรุป")[l]
    k = tr(1, 1.5, 9000, 25)[l]  # example amounts in plausible local money
    groups = tr(["Local", "Travaux", "Matériel", "Ouverture", "Trésorerie"], ["Premises", "Fit-out", "Equipment", "Opening", "Cash reserve"], ["Tempat", "Renovasi", "Peralatan", "Pembukaan", "Kas cadangan"], ["สถานที่", "ตกแต่ง", "อุปกรณ์", "เปิดร้าน", "เงินสำรอง"])[l]
    items = tr(
        [(0, "Dépôt de garantie", 6000), (0, "Droit au bail ou fonds de commerce", 0), (0, "Frais d'agence et de notaire", 2500), (1, "Électricité et plomberie", 8000), (1, "Extraction et ventilation", 5000), (1, "Décoration et enseigne", 4000), (2, "Machine à café et broyeur", 6000), (2, "Froid : frigos, congélateur, vitrine", 5500), (2, "Cuisson et préparation", 4500), (2, "Mobilier et terrasse", 4000), (2, "Tablette, imprimante, terminal de paiement", 700), (3, "Création de l'entreprise, licences, formations", 1500), (3, "Assurances", 900), (3, "Stock de départ", 1800), (3, "Communication d'ouverture", 800), (4, "Loyers et salaires d'avance", 15000)],
        [(0, "Rental bond", 6000), (0, "Key money or purchase of the business", 0), (0, "Legal and lease advice", 2500), (1, "Electrical and plumbing", 8000), (1, "Extraction and ventilation", 5000), (1, "Decoration and signage", 4000), (2, "Coffee machine and grinder", 6000), (2, "Fridges, freezer, display cabinet", 5500), (2, "Cooking and prep equipment", 4500), (2, "Furniture and outdoor seating", 4000), (2, "Tablet, receipt printer, card reader", 700), (3, "Registration, council approvals, training", 1500), (3, "Insurance", 900), (3, "Opening stock", 1800), (3, "Opening marketing", 800), (4, "Rent and wages in advance", 15000)],
        [(0, "Sewa tempat dibayar di muka", 6000), (0, "Take over usaha lama", 0), (0, "Notaris dan perjanjian sewa", 500), (1, "Listrik dan air", 3000), (1, "Exhaust dan ventilasi", 1500), (1, "Dekorasi dan papan nama", 2500), (2, "Mesin kopi dan grinder", 5000), (2, "Kulkas, freezer, showcase", 2000), (2, "Alat masak dan persiapan", 1500), (2, "Meja, kursi, area luar", 2000), (2, "Tablet dan printer struk", 500), (3, "Izin usaha dan sertifikat", 300), (3, "Asuransi", 200), (3, "Stok awal", 800), (3, "Promosi pembukaan", 400), (4, "Gaji dan listrik tiga bulan", 5000)],
        [(0, "เงินประกันค่าเช่า", 6000), (0, "ค่าเซ้งร้าน", 0), (0, "ค่าทำสัญญาและที่ปรึกษา", 800), (1, "ระบบไฟฟ้าและประปา", 4000), (1, "ระบบดูดควันและระบายอากาศ", 2500), (1, "ตกแต่งและป้ายร้าน", 3500), (2, "เครื่องชงกาแฟและเครื่องบด", 6000), (2, "ตู้เย็น ตู้แช่แข็ง ตู้โชว์", 3000), (2, "อุปกรณ์ทำอาหารและเตรียมของ", 2500), (2, "โต๊ะ เก้าอี้ พื้นที่ด้านนอก", 3000), (2, "แท็บเล็ตและเครื่องพิมพ์ใบเสร็จ", 600), (3, "จดทะเบียนและใบอนุญาต", 400), (3, "ประกันภัย", 400), (3, "สต็อกแรกเข้า", 1200), (3, "การตลาดช่วงเปิดร้าน", 600), (4, "ค่าเช่าและค่าแรงล่วงหน้า", 8000)])[l]
    items = [(g, n, a * k) for g, n, a in items]
    N = 60
    last = FIRST + N - 1
    b = Sheet(n_b, tr("Ce qu'il faut payer avant d'ouvrir", "What you pay before you open", "Yang dibayar sebelum buka", "สิ่งที่ต้องจ่ายก่อนเปิดร้าน")[l], tr("Montants d'exemple, à remplacer par vos devis. Les cases beiges se calculent.", "Example amounts, to replace with your own quotes. Beige cells are calculated.", "Angka contoh, ganti dengan penawaran yang Anda terima. Sel krem dihitung otomatis.", "ตัวเลขเป็นตัวอย่าง ให้แทนด้วยใบเสนอราคาของคุณ ช่องสีครีมคำนวณให้เอง")[l], [20, 46, 16, 16, 16, 16, 30])
    head = tr(["Poste", "Dépense", "Estimation", "Devis signé", "Déjà payé", "Reste à payer", "Note"], ["Group", "Cost", "Estimate", "Signed quote", "Already paid", "Still to pay", "Note"], ["Kelompok", "Pengeluaran", "Perkiraan", "Penawaran final", "Sudah dibayar", "Sisa bayar", "Catatan"], ["หมวด", "รายการ", "ประมาณการ", "ราคาที่ตกลงแล้ว", "จ่ายแล้ว", "ค้างจ่าย", "หมายเหตุ"])[l]
    b.head(head)
    for i in range(N):
        r, d = FIRST + i, items[i] if i < len(items) else None
        for c, v, st in zip("ABCDE", (groups[d[0]], d[1], d[2], None, None) if d else (None,) * 5, ("text", "text", "money", "money", "money")):
            b.put(f"{c}{r}", v, st)
        b.put(f"F{r}", d[2] if d else "", "cmoney", f'IF(B{r}="","",IF(D{r}="",C{r},D{r})-E{r})')
        b.put(f"G{r}", None, "text")
    b.options(f"A{FIRST}:A{last}", groups)

    # monthly forecast: sales = customers × spend × days
    labels = tr(["Clients par jour", "Ticket moyen (HT)", "Jours ouverts", "Ventes (HT)", "Matières premières", "Loyer et charges", "Salaires et cotisations", "Énergie, assurances, logiciels", "Remboursement du prêt", "Reste à la fin du mois", "Trésorerie cumulée"],
                ["Customers per day", "Average spend (ex tax)", "Days open", "Sales (ex tax)", "Food and drink cost", "Rent and outgoings", "Wages and super", "Power, insurance, software", "Loan repayment", "Left at the end of the month", "Cash since opening"],
                ["Pelanggan per hari", "Rata-rata belanja", "Hari buka", "Omzet", "Bahan baku", "Sewa per bulan", "Gaji karyawan", "Listrik, internet, aplikasi", "Cicilan pinjaman", "Sisa akhir bulan", "Kas sejak buka"],
                ["ลูกค้าต่อวัน", "ยอดเฉลี่ยต่อคน (ก่อนภาษี)", "วันที่เปิด", "ยอดขาย (ก่อนภาษี)", "ค่าวัตถุดิบ", "ค่าเช่า", "ค่าแรง", "ค่าไฟ ประกัน โปรแกรม", "ผ่อนเงินกู้", "คงเหลือสิ้นเดือน", "เงินสดสะสมตั้งแต่เปิด"])[l]
    spend, rent, wages, other, loan, cost = tr((9, 1800, 5500, 900, 700, 0.3), (12, 2800, 9500, 1200, 900, 0.3), (35000, 5000000, 12000000, 3000000, 0, 0.35), (120, 25000, 55000, 12000, 0, 0.35))[l]
    cust = [40, 45, 50, 55, 60, 62, 64, 66, 68, 70, 72, 74]
    f = Sheet(n_f, tr("Vos douze premiers mois", "Your first twelve months", "Dua belas bulan pertama", "สิบสองเดือนแรก")[l], tr("Changez les cases blanches. Commencez bas : un premier mois plein est rare.", "Change the white cells. Start low: a full first month is rare.", "Ubah sel putih. Mulai dari angka kecil: bulan pertama jarang langsung ramai.", "แก้ช่องสีขาว เริ่มจากตัวเลขต่ำ เดือนแรกมักยังไม่เต็ม")[l], [34] + [16 if l == "id" else 13] * 12 + [18 if l == "id" else 15])
    m_ = tr("Mois", "Month", "Bulan", "เดือน")[l]
    f.put("A3", tr("Coût matière en % des ventes", "Food and drink cost, % of sales", "Bahan baku, % dari omzet", "ค่าวัตถุดิบ % ของยอดขาย")[l], "ctext")
    f.put("B3", cost, "pct")
    f.head([""] + [f"{m_} {i}" for i in range(1, 13)] + [tr("Année", "Year", "Setahun", "ทั้งปี")[l]])
    left, tot = [], [0] * 11
    for j, lab_ in enumerate(labels):
        f.put(f"A{FIRST + j}", lab_, "ctext")
    for i in range(12):
        c = L(i + 1)
        sale = cust[i] * spend * 26
        row = [cust[i], spend, 26, sale, sale * cost, rent, wages, other, loan]
        row.append(sale - sum(row[4:9]))
        left.append(row[9])
        row.append(sum(left))
        fs = {3: f"{c}5*{c}6*{c}7", 4: f"{c}8*$B$3", 9: f"{c}8-SUM({c}9:{c}13)", 10: f"{c}14" if i == 0 else f"{L(i)}15+{c}14"}
        for j, v in enumerate(row):
            if j in fs:
                f.put(f"{c}{FIRST + j}", v, "cmoney", fs[j])
            else:
                f.put(f"{c}{FIRST + j}", v, "num" if j in (0, 2) else "money")
            tot[j] += v
    for j in (3, 4, 5, 6, 7, 8, 9):
        f.put(f"N{FIRST + j}", tot[j], "cmoney", f"SUM(B{FIRST + j}:M{FIRST + j})")
    f.put("A16", tr("Mois positif (1 = oui)", "Month above zero (1 = yes)", "Bulan untung (1 = ya)", "เดือนที่มีกำไร (1 = ใช่)")[l], "ctext")
    for i in range(12):
        f.put(f"{L(i + 1)}16", 1 if left[i] > 0 else 0, "cnum", f"IF({L(i + 1)}14>0,1,0)")
    f.colour("B14:M15", "B14<0", RED)

    s = Sheet(n_s, tr("Les chiffres à montrer à la banque", "The numbers a lender asks for", "Angka yang ditanya pemodal", "ตัวเลขที่ผู้ให้กู้ถาม")[l], tr("Remplissez ce que vous apportez et ce que vous empruntez.", "Fill in what you bring and what you borrow.", "Isi modal sendiri dan pinjaman.", "กรอกเงินของคุณเองและเงินกู้")[l], [46, 20], freeze=False)
    s.head(tr(["Poste", "Montant"], ["Group", "Amount"], ["Kelompok", "Jumlah"], ["หมวด", "จำนวนเงิน"])[l])
    A, F, D_, C = (f"'{n_b}'!${c}${FIRST}:${c}${last}" for c in "AFDC")
    total = sum(x[2] for x in items)
    out = []
    for i, g in enumerate(groups):
        v = sum(x[2] for x in items if x[0] == i)
        s.put(f"A{FIRST + i}", g, "ctext")
        # signed quote when there is one, estimate otherwise: paid + still to pay
        E_ = f"'{n_b}'!$E${FIRST}:$E${last}"
        s.put(f"B{FIRST + i}", v, "cmoney", f"SUMIFS({F},{A},A{FIRST + i})+SUMIFS({E_},{A},A{FIRST + i})")
        out.append([g, money(v, l, 0)])
    own, borrow = round(total * 0.4), total - round(total * 0.4)
    q_ = tr(["Total à financer", "Votre apport", "Prêt et autres financements", "Il manque", "Ventes à faire par mois pour ne rien perdre", "Clients par jour pour ne rien perdre", "Premier mois positif"],
            ["Total to finance", "Your own money", "Loan and other funding", "Still missing", "Monthly sales to break even", "Customers per day to break even", "First month above zero"],
            ["Total modal", "Modal sendiri", "Pinjaman dan modal lain", "Masih kurang", "Omzet titik impas (BEP) per bulan", "Pelanggan titik impas (BEP) per hari", "Bulan pertama untung"],
            ["รวมเงินที่ต้องใช้", "เงินของคุณเอง", "เงินกู้และแหล่งอื่น", "ยังขาดอีก", "ยอดขายต่อเดือนที่คุ้มทุน", "ลูกค้าต่อวันที่คุ้มทุน", "เดือนแรกที่มีกำไร"])[l]
    fixed = rent + wages + other + loan
    be = fixed / (1 - cost)
    P_ = f"'{n_f}'!"
    first = next((i + 1 for i, v in enumerate(left) if v > 0), 0)
    never = tr("Aucun", "None", "Belum ada", "ยังไม่มี")[l]
    vals = [(total, "cmoney", "SUM(B5:B9)"), (own, "money", None), (borrow, "money", None), (0, "cmoney", "B11-B12-B13"), (be, "cmoney", f"SUM({P_}B10:B13)/(1-{P_}$B$3)"), (be / spend / 26, "cnum", f"ROUNDUP(B15/{P_}B6/{P_}B7,0)"), (first or never, "cnum", f'IFERROR(MATCH(1,{P_}B16:M16,0),"{never}")')]
    for i, ((v, st, fm), lab_) in enumerate(zip(vals, q_)):
        if i == 5:
            v = int(-(-(be / spend / 26) // 1))
        s.put(f"A{11 + i}", lab_, "ctext")
        s.put(f"B{11 + i}", v, st, fm)
        if i in (0, 4, 5, 6):
            out.append([lab_, money(v, l, 0) if i in (0, 4) else str(v)])
    s.colour("B14", "B14>0", RED)
    lines = tr(["Remplacez chaque montant d'exemple par un devis. Quand un devis est signé, tapez-le dans sa colonne : il remplace l'estimation.", "Dans Prévisionnel, changez les clients par jour, le ticket moyen et les jours ouverts. Tout est hors taxe.", "Les cases rouges montrent les mois où l'argent manque. Prévoyez assez de trésorerie pour les passer.", "Dans Synthèse, tapez votre apport et votre prêt. Il manque doit arriver à zéro.", "Refaites une copie avec 30 % de clients en moins. Si le projet tient encore, il est solide."],
               ["Replace every example amount with a quote. Once a quote is signed, type it in its column: it replaces the estimate.", "On Forecast, change customers per day, average spend and days open. Everything is excluding tax.", "Red cells show the months when money runs short. Keep enough cash to get through them.", "On Summary, type your own money and your loan. Still missing must reach zero.", "Make a copy with 30% fewer customers. If the project still holds, it is solid."],
               ["Ganti setiap angka contoh dengan penawaran asli. Setelah penawaran disetujui, ketik di kolomnya: angka itu menggantikan perkiraan.", "Di sheet Proyeksi, ubah pelanggan per hari, rata-rata belanja, dan hari buka.", "Sel merah menunjukkan bulan saat uang kurang. Siapkan kas cadangan untuk melewatinya.", "Di sheet Ringkasan, isi modal sendiri dan pinjaman. Kolom Masih kurang harus menjadi nol.", "Buat salinan dengan pelanggan 30% lebih sedikit. Kalau hitungannya masih aman, rencana Anda kuat."],
               ["แทนตัวเลขตัวอย่างทุกช่องด้วยใบเสนอราคาจริง เมื่อตกลงราคาแล้วให้พิมพ์ในช่องของมัน ตัวเลขนั้นจะใช้แทนประมาณการ", "ในหน้าประมาณการ แก้ลูกค้าต่อวัน ยอดเฉลี่ยต่อคน และวันที่เปิด ทั้งหมดเป็นยอดก่อนภาษี", "ช่องสีแดงคือเดือนที่เงินไม่พอ ต้องมีเงินสำรองพอให้ผ่านไปได้", "ในหน้าสรุป กรอกเงินของคุณเองและเงินกู้ ช่องยังขาดอีกต้องเป็นศูนย์", "ทำสำเนาโดยลดลูกค้าลง 30% ถ้ายังอยู่ได้ แผนของคุณแข็งแรง"])[l]
    file = f"{slug}.xlsx"
    save(file, [b, f, s, help_sheet(l, lines, slug)])
    preview(slug, file, [n_b, n_f, n_s, HELP[l]], n_s, tr(["Poste", "Montant d'exemple"], ["Group", "Example amount"], ["Kelompok", "Angka contoh"], ["หมวด", "ตัวเลขตัวอย่าง"])[l], out)


# ── 6. Allergen chart ───────────────────────────────────────────────────────
ALLERGEN_SLUG = tr("tableau-allergenes-restaurant", "allergen-matrix-template", "daftar-alergen-menu", "allergen-matrix-template-th")
# fr: EU regulation 1169/2011 annex II. en: Food Standards Code (Australia, NZ), then the two extra ones of the UK and EU list.
# id: BPOM regulation 31/2018 article 49. th: Ministry of Public Health notification 367, item 6. The last ones of id and th are extras.
ALLERGENS = tr("Gluten;Crustacés;Œufs;Poissons;Arachides;Soja;Lait;Fruits à coque;Céleri;Moutarde;Sésame;Sulfites;Lupin;Mollusques".split(";"),
               "Wheat;Gluten (rye, barley, oats);Crustacean;Mollusc;Egg;Fish;Milk;Peanut;Soy;Sesame;Tree nuts;Lupin;Sulphites;Celery (UK, EU);Mustard (UK, EU)".split(";"),
               "Gluten;Telur;Ikan;Krustase;Moluska;Kacang tanah;Kedelai;Susu;Kacang pohon;Sulfit;Wijen (tambahan)".split(";"),
               "กลูเตน;กุ้ง ปู กั้ง;ไข่;ปลา;ถั่วลิสง;ถั่วเหลือง;นม;ถั่วเปลือกแข็ง;ซัลไฟต์;หอย (เพิ่มเติม);งา (เพิ่มเติม)".split(";"))
MARKS = tr(("oui", "traces"), ("yes", "may"), ("ya", "mungkin"), ("มี", "อาจมี"))


def allergens(l):
    slug, al, (yes, may) = ALLERGEN_SLUG[l], ALLERGENS[l], MARKS[l]
    n_c, n_i, n_d = tr("Tableau", "Chart", "Tabel", "ตาราง")[l], tr("Ingrédients", "Ingredients", "Bahan", "วัตถุดิบ")[l], tr("Plats", "Dishes", "Menu", "เมนู")[l]
    # ingredient: {allergen index: 1 contains, 2 may contain}
    ING = tr([("Pâte brisée", {0: 1, 6: 1, 2: 2}), ("Œufs", {2: 1}), ("Crème liquide", {6: 1}), ("Lardons", {}), ("Vinaigrette maison", {9: 1, 11: 1}), ("Salade verte", {})],
             [("Sourdough", {0: 1, 1: 1, 9: 2}), ("Eggs", {4: 1}), ("Feta", {6: 1}), ("Avocado", {}), ("Dukkah", {9: 1, 10: 1, 7: 2})],
             [("Mie telur", {0: 1, 1: 1}), ("Telur", {1: 1}), ("Kecap manis", {6: 1, 0: 1}), ("Udang", {3: 1}), ("Saus kacang", {5: 1}), ("Sayur", {})],
             [("เส้นจันท์", {}), ("กุ้งสด", {1: 1}), ("ไข่ไก่", {2: 1}), ("ถั่วลิสงคั่ว", {4: 1}), ("น้ำปลา", {3: 1}), ("เต้าหู้", {5: 1})])[l]
    DISH = tr([("Quiche lorraine", [0, 1, 2, 3]), ("Salade de saison", [5, 4])], [("Avocado toast", [0, 3, 2]), ("Eggs with dukkah", [1, 0, 4])], [("Mie goreng udang", [0, 1, 2, 3, 5]), ("Gado-gado", [5, 1, 4])], [("ผัดไทยกุ้งสด", [0, 1, 2, 3, 4, 5]), ("ไข่เจียว", [2, 4])])[l]
    NI, ND, K, n = 150, 40, 10, len(al)
    il, dl = FIRST + NI - 1, FIRST + ND - 1
    s = Sheet(n_i, tr("Allergènes de chaque ingrédient", "Allergens in each ingredient", "Alergen di setiap bahan", "สารก่อภูมิแพ้ในวัตถุดิบแต่ละอย่าง")[l],
              tr(f"Lisez l'étiquette, puis choisissez « {yes} » ou « {may} ». Notez la date : sans date, le tableau affiche « à vérifier ».", f"Read the label, then choose “{yes}” (contains) or “{may}” (may contain). Add the date: without it, the chart says “to check”.", f"Baca label, lalu pilih “{yes}” atau “{may}”. Isi tanggal: tanpa tanggal, tabel menampilkan “cek dulu”.", f"อ่านฉลาก แล้วเลือก “{yes}” หรือ “{may}” ใส่วันที่ด้วย ถ้าไม่มีวันที่ ตารางจะขึ้นว่า “ต้องตรวจ”")[l], [30, 14] + [12] * n)
    s.head([tr("Ingrédient", "Ingredient", "Bahan", "วัตถุดิบ")[l], tr("Étiquette lue le", "Label read on", "Label dibaca tgl", "วันที่อ่านฉลาก")[l]] + al)
    s.heights[4] = 46
    last = L(1 + n)
    for i in range(NI):
        r, d = FIRST + i, ING[i] if i < len(ING) else None
        s.put(f"A{r}", d[0] if d else None, "text")
        s.put(f"B{r}", D(YEAR, 1, 4) if d and i != len(ING) - 1 else None, "date")
        for a in range(n):
            s.put(f"{L(2 + a)}{r}", {1: yes, 2: may}.get(d[1].get(a)) if d else None, "text")
    s.options(f"C{FIRST}:{last}{il}", [yes, may])
    s.colour(f"C{FIRST}:{last}{il}", f'C{FIRST}="{yes}"', RED)
    s.colour(f"C{FIRST}:{last}{il}", f'C{FIRST}="{may}"', AMBER)
    p = Sheet(n_d, tr("Ce que contient chaque plat", "What goes into each dish", "Isi setiap menu", "ส่วนผสมของแต่ละเมนู")[l], tr("Choisissez les ingrédients dans la liste, sans oublier l'huile, la sauce et la garniture.", "Choose the ingredients from the list. Do not forget the oil, the sauce and the garnish.", "Pilih bahan dari daftar. Jangan lupa minyak, saus, dan taburan.", "เลือกวัตถุดิบจากรายการ อย่าลืมน้ำมัน ซอส และของโรยหน้า")[l], [32] + [18] * K)
    p.head([tr("Plat", "Dish", "Menu", "เมนู")[l]] + [f"{tr('Ingrédient', 'Ingredient', 'Bahan', 'วัตถุดิบ')[l]} {i}" for i in range(1, K + 1)])
    for i in range(ND):
        r, d = FIRST + i, DISH[i] if i < len(DISH) else None
        p.put(f"A{r}", d[0] if d else None, "text")
        for k in range(K):
            p.put(f"{L(1 + k)}{r}", ING[d[1][k]][0] if d and k < len(d[1]) else None, "text")
    names = f"'{n_i}'!$A${FIRST}:$A${il}"
    p.options(f"B{FIRST}:{L(K)}{dl}", names)
    c = Sheet(n_c, tr("Tableau des allergènes de la carte", "Allergen chart for the menu", "Tabel alergen menu", "ตารางสารก่อภูมิแพ้ของเมนู")[l],
              tr("Rempli tout seul depuis Plats et Ingrédients. ● : contient. (T) : traces possibles. Imprimez cette feuille.", "Filled in from Dishes and Ingredients. ● contains. (T) may contain. Print this sheet.", "Terisi otomatis dari sheet Menu dan Bahan. ● mengandung. (T) mungkin mengandung. Cetak sheet ini.", "กรอกให้เองจากหน้าเมนูและวัตถุดิบ ● คือมี (T) คืออาจมี พิมพ์หน้านี้ได้เลย")[l], [30] + [11] * n + [16])
    todo, ok = tr(("à vérifier", "vérifié"), ("to check", "checked"), ("cek dulu", "sudah dicek"), ("ต้องตรวจ", "ตรวจแล้ว"))[l]
    c.head([tr("Plat", "Dish", "Menu", "เมนู")[l]] + al + [tr("Étiquettes", "Labels", "Label", "ฉลาก")[l]])
    c.heights[4] = 46
    end, rows = L(n + 1), []
    for i in range(ND):
        r, d = FIRST + i, DISH[i] if i < len(DISH) else None
        parts = [ING[x][1] for x in d[1]] if d else []
        c.put(f"A{r}", d[0] if d else "", "ctext", f"IF('{n_d}'!A{r}=\"\",\"\",'{n_d}'!A{r})")
        line = [d[0]] if d else None
        for a in range(n):
            col = f"'{n_i}'!{L(2 + a)}${FIRST}:{L(2 + a)}${il}"
            count = lambda m: "+".join(f"IF('{n_d}'!${L(1 + k)}{r}=\"\",0,COUNTIFS({names},'{n_d}'!${L(1 + k)}{r},{col},\"{m}\"))" for k in range(K))
            v = "●" if any(x.get(a) == 1 for x in parts) else "(T)" if any(x.get(a) == 2 for x in parts) else ""
            c.put(f"{L(1 + a)}{r}", v, "ctext", f'IF($A{r}="","",IF({count(yes)}>0,"●",IF({count(may)}>0,"(T)","")))')
            if d:
                line.append(v)
        seen = "+".join(f"IF('{n_d}'!{L(1 + k)}{r}=\"\",0,MIN(1,COUNTIFS({names},'{n_d}'!{L(1 + k)}{r},'{n_i}'!$B${FIRST}:$B${il},\">0\")))" for k in range(K))
        st = (todo if any(x == len(ING) - 1 for x in d[1]) else ok) if d else ""
        c.put(f"{end}{r}", st, "ctext", f"IF($A{r}=\"\",\"\",IF(OR(COUNTA('{n_d}'!B{r}:{L(K)}{r})=0,COUNTA('{n_d}'!B{r}:{L(K)}{r})>{seen}),\"{todo}\",\"{ok}\"))")
        if d:
            rows.append([line[0], ", ".join(al[a].split(" (")[0] for a in range(n) if line[1 + a] == "●") or "–", ", ".join(al[a].split(" (")[0] for a in range(n) if line[1 + a] == "(T)") or "–", st])
    c.colour(f"B{FIRST}:{L(n)}{dl}", f'B{FIRST}="●"', RED)
    c.colour(f"B{FIRST}:{L(n)}{dl}", f'B{FIRST}="(T)"', AMBER)
    c.colour(f"{end}{FIRST}:{end}{dl}", f'{end}{FIRST}="{todo}"', AMBER)
    c.colour(f"{end}{FIRST}:{end}{dl}", f'{end}{FIRST}="{ok}"', GREEN)
    lines = tr(["Dans Ingrédients, inscrivez chaque produit que vous achetez et lisez son étiquette : les allergènes y sont écrits en gras ou soulignés.", "Tapez la date de lecture. Tant qu'un ingrédient n'a pas de date, les plats qui l'utilisent restent « à vérifier ».", "Dans Plats, choisissez les ingrédients de chaque plat, y compris huile de friture, sauces, bouillons et décor.", "Imprimez Tableau et gardez-le à la portée des clients. Réimprimez à chaque changement de carte ou de fournisseur.", "Ce fichier aide à s'organiser. Il ne remplace ni la lecture des étiquettes, ni la formation de l'équipe, ni l'avis d'un professionnel de l'hygiène."],
               ["On Ingredients, list every product you buy and read its label: allergens are named there.", "Type the date you read it. Until an ingredient has a date, dishes using it stay “to check”.", "On Dishes, choose the ingredients of each dish, including frying oil, sauces, stock and garnish.", "Print Chart and keep it where staff and customers can see it. Print it again whenever the menu or a supplier changes.", "This file helps you stay organised. It does not replace reading labels, training your team or advice from a food safety professional."],
               ["Di sheet Bahan, tulis setiap produk yang Anda beli dan baca labelnya: informasi alergen ada di dekat daftar bahan.", "Isi tanggal saat label dibaca. Selama tanggal kosong, menu yang memakai bahan itu tetap “cek dulu”.", "Di sheet Menu, pilih bahan setiap menu, termasuk minyak goreng, saus, kaldu, dan taburan.", "Cetak sheet Tabel dan simpan di tempat yang mudah dilihat. Cetak ulang setiap kali menu atau pemasok berubah.", "File ini membantu Anda rapi. File ini tidak menggantikan membaca label, melatih karyawan, atau saran ahli keamanan pangan."],
               ["ในหน้าวัตถุดิบ ใส่สินค้าทุกอย่างที่ซื้อและอ่านฉลาก ข้อมูลสำหรับผู้แพ้อาหารจะอยู่บนฉลาก", "ใส่วันที่อ่านฉลาก ถ้ายังไม่มีวันที่ เมนูที่ใช้วัตถุดิบนั้นจะยังขึ้นว่า “ต้องตรวจ”", "ในหน้าเมนู เลือกวัตถุดิบของแต่ละจาน รวมน้ำมันทอด ซอส น้ำซุป และของโรยหน้า", "พิมพ์หน้าตารางและเก็บไว้ในที่ที่พนักงานและลูกค้าเห็น พิมพ์ใหม่ทุกครั้งที่เมนูหรือผู้ขายเปลี่ยน", "ไฟล์นี้ช่วยจัดระเบียบเท่านั้น ไม่ได้แทนการอ่านฉลาก การฝึกพนักงาน หรือคำแนะนำจากผู้เชี่ยวชาญด้านความปลอดภัยอาหาร"])[l]
    file = f"{slug}.xlsx"
    save(file, [c, s, p, help_sheet(l, lines, slug)])
    preview(slug, file, [n_c, n_i, n_d, HELP[l]], n_c, tr(["Plat", "Contient", "Traces possibles", "Étiquettes"], ["Dish", "Contains", "May contain", "Labels"], ["Menu", "Mengandung", "Mungkin mengandung", "Label"], ["เมนู", "มี", "อาจมี", "ฉลาก"])[l], rows, f"{slug}.pdf")


# ── 7. Staff roster ─────────────────────────────────────────────────────────
ROSTER_SLUG = tr("planning-restaurant-excel", "restaurant-roster-template", "template-jadwal-shift-excel", "restaurant-roster-template-th")


def roster(l):
    slug = ROSTER_SLUG[l]
    n_t, n_w, n_s = tr("Équipe", "Team", "Tim", "ทีม")[l], tr("Semaine", "Week", "Minggu", "สัปดาห์")[l], tr("Bilan", "Summary", "Ringkasan", "สรุป")[l]
    TEAM = tr([("Camille", "Salle", 17, 35), ("Nadir", "Cuisine", 19, 39), ("Jo", "Salle", 16, 20)], [("Sam", "Barista", 32, 38), ("Alex", "Kitchen", 34, 38), ("Kim", "Floor", 31, 20)], [("Ayu", "Kasir", 20000, 40), ("Bagus", "Barista", 22000, 40), ("Dewi", "Dapur", 20000, 40)], [("ฝน", "บาริสต้า", 70, 48), ("ต้น", "ครัว", 75, 48), ("มิ้นท์", "เสิร์ฟ", 60, 24)])[l]
    t = dt.time
    SH = tr([(0, {1: (t(10), t(15)), 2: (t(10), t(15)), 4: (t(10), t(15)), 5: (t(10), t(15))}, 30), (0, {4: (t(18, 30), t(23)), 5: (t(18, 30), t(23, 30))}, 0), (1, {1: (t(9), t(17)), 2: (t(9), t(17)), 3: (t(9), t(17)), 4: (t(9), t(17)), 5: (t(9), t(17))}, 30), (2, {4: (t(18), t(23)), 5: (t(18), t(0, 30))}, 0)],
            [(0, {0: (t(6, 30), t(14, 30)), 1: (t(6, 30), t(14, 30)), 2: (t(6, 30), t(14, 30)), 3: (t(6, 30), t(14, 30)), 4: (t(6, 30), t(14, 30))}, 30), (1, {0: (t(7), t(15)), 1: (t(7), t(15)), 3: (t(7), t(15)), 4: (t(7), t(15)), 5: (t(7), t(15))}, 30), (2, {4: (t(17), t(22)), 5: (t(8), t(15)), 6: (t(8), t(15))}, 30)],
            [(0, {0: (t(8), t(16)), 1: (t(8), t(16)), 2: (t(8), t(16)), 3: (t(8), t(16)), 4: (t(8), t(16))}, 60), (1, {0: (t(8), t(16)), 2: (t(8), t(16)), 3: (t(15), t(23)), 4: (t(15), t(23)), 5: (t(15), t(23))}, 60), (2, {1: (t(15), t(23)), 2: (t(15), t(23)), 4: (t(15), t(23)), 5: (t(15), t(23)), 6: (t(15), t(23))}, 60)],
            [(0, {0: (t(7), t(16)), 1: (t(7), t(16)), 2: (t(7), t(16)), 3: (t(7), t(16)), 4: (t(7), t(16))}, 60), (1, {1: (t(9), t(18)), 2: (t(9), t(18)), 3: (t(9), t(18)), 4: (t(9), t(18)), 5: (t(9), t(18))}, 60), (2, {5: (t(10), t(19)), 6: (t(10), t(19))}, 60)])[l]
    sales = tr(6200, 11500, 14000000, 45000)[l]
    NT, NL, NW = 25, 24, 4
    tl, wl = FIRST + NT - 1, FIRST + NL - 1
    e = Sheet(n_t, tr("Votre équipe", "Your team", "Tim Anda", "ทีมของคุณ")[l], WHITE[l], [26, 20, 22, 20])
    e.head(tr(["Prénom", "Poste", "Coût d'une heure (chargé)", "Heures au contrat par semaine"], ["Name", "Role", "Cost per hour (with on-costs)", "Agreed hours per week"], ["Nama", "Posisi", "Biaya per jam", "Jam kerja per minggu"], ["ชื่อ", "ตำแหน่ง", "ค่าแรงต่อชั่วโมง", "ชั่วโมงที่ตกลงต่อสัปดาห์"])[l])
    for i in range(NT):
        d = TEAM[i] if i < len(TEAM) else (None,) * 4
        for c, v, st in zip("ABCD", d, ("text", "text", "money", "num")):
            e.put(f"{c}{FIRST + i}", v, st)
    names, cost, contract = (f"'{n_t}'!${c}${FIRST}:${c}${tl}" for c in "ACD")
    weeks, hours_by = [], {}
    start0 = D(YEAR, 1, 4)  # a Monday
    out, tot_h, tot_c = [], 0, 0
    lab = tr(("Personnes présentes", "Heures du jour", "Coût de la semaine", "Ventes prévues HT", "Coût du personnel / ventes"), ("People on", "Hours that day", "Cost of the week", "Expected sales ex tax", "Labour cost / sales"), ("Jumlah orang", "Jam hari itu", "Biaya minggu ini", "Perkiraan omzet", "Biaya karyawan / omzet"), ("จำนวนคน", "ชั่วโมงของวัน", "ค่าแรงสัปดาห์นี้", "ยอดขายที่คาด (ก่อนภาษี)", "ค่าแรง / ยอดขาย"))[l]
    for w in range(1, NW + 1):
        s = Sheet(f"{n_w} {w}", f"{tr('Planning', 'Roster', 'Jadwal shift', 'ตารางกะ')[l]} · {n_w} {w}", tr("Une ligne par service : début, fin, pause en minutes. Deux services le même jour : deux lignes pour la même personne.", "One line per shift pattern: start, finish, break in minutes. Split shift: use two lines for the same person.", "Satu baris per orang: jam masuk, jam pulang, istirahat (menit). Shift terpisah: pakai dua baris untuk orang yang sama.", "หนึ่งบรรทัดต่อคน: เวลาเข้า เวลาออก พักกี่นาที ถ้าทำสองช่วงในวันเดียวให้ใช้สองบรรทัด")[l], [20, 14] + [7.5] * 13 + [9, 10, 12] + [7] * 7)
        s.head([tr("Prénom", "Name", "Nama", "ชื่อ")[l]] + [x for d in range(7) for x in (DAYS[l][d], "→")] + tr(["Pause (min)", "Heures", "Coût"], ["Break (min)", "Hours", "Cost"], ["Istirahat (menit)", "Jam", "Biaya"], ["พัก (นาที)", "ชั่วโมง", "ค่าแรง"])[l] + [f"{x} (h)" for x in DAYS[l]])
        s.put("Q1", tr("Lundi", "Monday", "Senin", "วันจันทร์")[l], "ctext")
        if w == 1:
            s.put("R1", start0, "date")
        else:
            s.put("R1", start0 + dt.timedelta(7 * (w - 1)), "cdate", f"'{n_w} {w - 1}'!R1+7")
        dayh, dayn, wc = [0] * 7, [0] * 7, 0
        for i in range(NL):
            r = FIRST + i
            d = SH[i] if w == 1 and i < len(SH) else None
            s.put(f"A{r}", TEAM[d[0]][0] if d else None, "text")
            tot = 0
            for g in range(7):
                a, b = d[1].get(g, (None, None)) if d else (None, None)
                s.put(f"{L(1 + 2 * g)}{r}", a, "time")
                s.put(f"{L(2 + 2 * g)}{r}", b, "time")
                if a:
                    h = ((b.hour * 60 + b.minute - a.hour * 60 - a.minute) % 1440 - d[2]) / 60
                    tot += h
                    dayh[g] += h
                    dayn[g] += 1
            s.put(f"P{r}", d[2] if d else None, "num")
            for g in range(7):  # hours of that day, past midnight included
                x, y = L(1 + 2 * g), L(2 + 2 * g)
                p_ = d[1].get(g) if d else None
                v = ((p_[1].hour * 60 + p_[1].minute - p_[0].hour * 60 - p_[0].minute) % 1440 - d[2]) / 60 if p_ else ""
                s.put(f"{L(18 + g)}{r}", v, "cnum", f'IF(OR({x}{r}="",{y}{r}=""),"",ROUND(IF({y}{r}<{x}{r},{y}{r}+1-{x}{r},{y}{r}-{x}{r})*24-$P{r}/60,2))')
            s.put(f"Q{r}", round(tot, 6) if d else "", "cnum", f'IF($A{r}="","",SUM(S{r}:Y{r}))')
            k = tot * TEAM[d[0]][2] if d else 0
            wc += k
            s.put(f"R{r}", k if d else "", "cmoney", f'IF($A{r}="","",Q{r}*IFERROR(INDEX({cost},MATCH($A{r},{names},0)),0))')
            if d:
                hours_by[d[0]] = hours_by.get(d[0], 0) + tot
                out.append([TEAM[d[0]][0]] + [f"{a[0]:%H:%M}–{a[1]:%H:%M}" if (a := d[1].get(g)) else "" for g in range(7)] + [f"{tot:g}".replace(".", "," if l in ("fr", "id") else ".")])
        s.options(f"A{FIRST}:A{wl}", names)
        r = wl + 1
        s.put(f"A{r}", lab[0], "ctext")
        s.put(f"A{r + 1}", lab[1], "ctext")
        for g in range(7):
            x, y = L(1 + 2 * g), L(2 + 2 * g)
            s.put(f"{x}{r}", dayn[g], "cnum", f"COUNT({x}{FIRST}:{x}{wl})")
            s.put(f"{y}{r}", None, "ctext")
            s.put(f"{x}{r + 1}", round(dayh[g], 6), "cnum", f"SUM({L(18 + g)}{FIRST}:{L(18 + g)}{wl})")
            s.put(f"{y}{r + 1}", None, "ctext")
        s.put(f"P{r}", None, "ctext")
        s.put(f"Q{r}", round(sum(dayh), 6), "cnum", f"SUM(Q{FIRST}:Q{wl})")
        s.put(f"R{r}", wc, "cmoney", f"SUM(R{FIRST}:R{wl})")
        r += 3
        s.put(f"A{r}", lab[2], "ctext"); s.put(f"B{r}", wc, "cmoney", f"R{wl + 1}")
        s.put(f"A{r + 1}", lab[3], "ctext"); s.put(f"B{r + 1}", sales if w == 1 else None, "money")
        s.put(f"A{r + 2}", lab[4], "ctext"); s.put(f"B{r + 2}", wc / sales if w == 1 else "", "cpct", f'IF(SUM(B{r + 1})=0,"",B{r}/B{r + 1})')
        s.widths[1] = 13.5
        if w == 1:
            tot_h, tot_c = sum(dayh), wc
        weeks.append(s)
    b = Sheet(n_s, tr("Heures par personne, sur quatre semaines", "Hours per person over four weeks", "Jam per orang selama empat minggu", "ชั่วโมงต่อคน สี่สัปดาห์")[l], tr("Calculé tout seul. Rouge : plus d'heures que prévu au contrat.", "Calculated for you. Red: more hours than agreed.", "Terhitung otomatis. Merah: jam melebihi kesepakatan.", "คำนวณให้เอง สีแดงคือเกินชั่วโมงที่ตกลง")[l], [26, 16, 14, 14, 14, 14, 16])
    b.head([tr("Prénom", "Name", "Nama", "ชื่อ")[l], tr("Contrat (h)", "Agreed (h)", "Kesepakatan (jam)", "ที่ตกลง (ชม.)")[l]] + [f"{n_w} {w}" for w in range(1, NW + 1)] + [tr("Écart total (h)", "Total difference (h)", "Selisih total (jam)", "ต่างรวม (ชม.)")[l]])
    for i in range(NT):
        r, d = FIRST + i, TEAM[i] if i < len(TEAM) else None
        b.put(f"A{r}", d[0] if d else "", "ctext", f"IF('{n_t}'!A{r}=\"\",\"\",'{n_t}'!A{r})")
        b.put(f"B{r}", d[3] if d else "", "cnum", f"IF($A{r}=\"\",\"\",'{n_t}'!D{r})")
        for w in range(1, NW + 1):
            ref = f"'{n_w} {w}'!"
            b.put(f"{L(1 + w)}{r}", (round(hours_by.get(i, 0), 6) if w == 1 else 0) if d else "", "cnum", f'IF($A{r}="","",SUMIF({ref}$A${FIRST}:$A${wl},$A{r},{ref}$Q${FIRST}:$Q${wl}))')
        # only the weeks that are planned count
        b.put(f"G{r}", round(hours_by.get(i, 0) - d[3], 6) if d else "", "cnum", f'IF($A{r}="","",SUM(C{r}:F{r})-B{r}*COUNTIF(C{r}:F{r},">0"))')
    b.colour(f"C{FIRST}:F{FIRST + NT - 1}", f'AND($A{FIRST}<>"",SUM(C{FIRST})>SUM($B{FIRST}))', RED)
    lines = tr(["Dans Équipe, tapez les prénoms, le coût d'une heure charges comprises et les heures du contrat.", "Dans Semaine 1, changez la date du lundi : les autres semaines suivent. Tapez les heures comme 09:00.", "Un service qui finit après minuit est compté correctement : 18:00 → 00:30 donne six heures et demie.", "Pour une coupure, utilisez deux lignes pour la même personne. Bilan additionne les deux.", "Le fichier compte des heures. Il ne connaît ni votre convention collective, ni les majorations, ni les repos obligatoires : vérifiez-les avant d'afficher le planning."],
               ["On Team, type the names, the cost of one hour including on-costs, and the agreed hours.", "On Week 1, change the Monday date: the other weeks follow. Type times like 09:00.", "A shift that ends after midnight is counted correctly: 18:00 → 00:30 is six and a half hours.", "For a split shift, use two lines for the same person. Summary adds them together.", "The file counts hours. It does not know your award, penalty rates or minimum rest between shifts: check those before you publish the roster."],
               ["Di sheet Tim, isi nama, biaya per jam, dan jam kerja yang disepakati.", "Di Minggu 1, ganti tanggal hari Senin: minggu lain mengikuti. Tulis jam seperti 09:00.", "Shift yang selesai lewat tengah malam tetap benar: 18:00 → 00:30 dihitung enam setengah jam.", "Untuk shift terpisah, pakai dua baris untuk orang yang sama. Ringkasan menjumlahkannya.", "File ini menghitung jam. Aturan lembur, hari libur, dan istirahat minimum tidak dihitung: cek dulu aturan ketenagakerjaan yang berlaku."],
               ["ในหน้าทีม ใส่ชื่อ ค่าแรงต่อชั่วโมง และชั่วโมงที่ตกลงกัน", "ในสัปดาห์ 1 เปลี่ยนวันที่ของวันจันทร์ สัปดาห์อื่นจะเปลี่ยนตาม พิมพ์เวลาแบบ 09:00", "กะที่เลิกหลังเที่ยงคืนนับถูกต้อง: 18:00 → 00:30 คือหกชั่วโมงครึ่ง", "ถ้าทำสองช่วงในวันเดียว ใช้สองบรรทัดสำหรับคนเดียวกัน หน้าสรุปจะรวมให้", "ไฟล์นี้นับชั่วโมงเท่านั้น ไม่ได้คิดค่าล่วงเวลา วันหยุด หรือเวลาพักตามกฎหมาย ตรวจสอบก่อนประกาศตาราง"])[l]
    file = f"{slug}.xlsx"
    save(file, [e, *weeks, b, help_sheet(l, lines, slug)])
    out.append([lab[4], "", "", "", "", "", "", "", pct(tot_c / sales, l)])
    preview(slug, file, [n_t, f"{n_w} 1 – {NW}", n_s, HELP[l]], f"{n_w} 1", [tr("Prénom", "Name", "Nama", "ชื่อ")[l]] + DAYS[l] + [tr("Heures", "Hours", "Jam", "ชั่วโมง")[l]], out)


# ── 8. Opening and closing checklist ────────────────────────────────────────
CHECK_SLUG = tr("check-list-ouverture-fermeture-restaurant", "restaurant-opening-closing-checklist", "sop-buka-tutup-cafe", "opening-closing-checklist-th")
OPEN_TASKS = tr("Désactiver l'alarme, allumer lumières et ventilation;Relever la température de chaque frigo;Vérifier les livraisons et ranger le frais d'abord;Contrôler les dates et la rotation des produits;Se laver les mains, tenue propre;Allumer fours, plaques et machine à café;Mise en place : préparations du jour;Nettoyer tables, chaises et sanitaires;Compter le fond de caisse;Allumer la caisse, tester l'imprimante et le terminal de carte;Mettre à jour plats du jour et ruptures;Briefing : réservations, allergènes, suggestions;Sortir la terrasse et l'enseigne;Ouvrir la porte à l'heure".split(";"),
                "Turn off the alarm, lights and ventilation on;Write down each fridge temperature;Check deliveries and put chilled food away first;Check use-by dates and rotate stock;Wash hands, clean uniform on;Turn on ovens, grill and coffee machine;Dial in the grinder and taste a shot;Prep list for the day done;Wipe tables, chairs and toilets;Count the float;Turn on the till, test the printer and card terminal;Update specials and sold-out items;Team brief: bookings, allergens, specials;Signs and outdoor seating out, doors open on time".split(";"),
                "Matikan alarm, nyalakan lampu dan ventilasi;Catat suhu setiap kulkas;Cek barang datang, simpan bahan dingin lebih dulu;Cek tanggal kedaluwarsa, pakai yang lama dulu (FIFO);Cuci tangan, seragam bersih;Nyalakan mesin kopi, kompor, dan showcase;Kalibrasi grinder dan cicipi espresso;Siapkan bahan untuk hari ini;Bersihkan meja, kursi, dan toilet;Hitung uang modal kasir;Nyalakan kasir, tes printer dan QRIS;Perbarui menu habis dan promo hari ini;Briefing tim: menu, target, pembagian tugas;Pasang papan nama, buka tepat waktu".split(";"),
                "ปิดสัญญาณกันขโมย เปิดไฟและระบบระบายอากาศ;จดอุณหภูมิตู้เย็นทุกตู้;ตรวจรับของ เก็บของสดก่อน;เช็กวันหมดอายุ ใช้ของเก่าก่อน;ล้างมือ ใส่ชุดสะอาด;เปิดเครื่องชงกาแฟ เตา และตู้แช่;ปรับเบอร์บดและชิมช็อตแรก;เตรียมวัตถุดิบของวัน;เช็ดโต๊ะ เก้าอี้ และทำความสะอาดห้องน้ำ;นับเงินทอนตั้งต้น;เปิดเครื่องคิดเงิน ทดสอบเครื่องพิมพ์และ QR พร้อมเพย์;อัปเดตเมนูที่หมดและโปรโมชัน;ประชุมสั้นก่อนเปิดร้าน;ตั้งป้าย เปิดร้านตรงเวลา".split(";"))
CLOSE_TASKS = tr("Dernière commande annoncée en cuisine;Refroidir vite et filmer les préparations, noter la date;Jeter et noter les pertes;Nettoyer plans de travail, plaques et hotte;Laver et désinfecter planches et couteaux;Nettoyer la machine à café;Laver le sol, vider les poubelles;Relever la température de chaque frigo;Compter la caisse, comparer au total attendu;Imprimer le rapport du jour, mettre l'argent au coffre;Noter ce qu'il faut commander demain;Rentrer la terrasse, vérifier les toilettes;Couper gaz, fours et lumières;Fermer portes et fenêtres, activer l'alarme".split(";"),
                 "Last orders called to the kitchen;Cool food quickly, cover it, label with the date;Bin and record waste;Clean benches, grill and range hood;Wash and sanitise boards and knives;Backflush and clean the coffee machine;Mop floors, empty bins;Write down each fridge temperature;Count the till, compare with the expected total;Print the day's report, cash in the safe;Write tomorrow's order list;Bring in outdoor seating, check the toilets;Gas, ovens and lights off;Lock doors and windows, alarm on".split(";"),
                 "Umumkan last order ke dapur;Dinginkan, tutup, dan beri tanggal sisa bahan;Buang dan catat bahan terbuang;Bersihkan meja kerja, kompor, dan exhaust;Cuci dan sanitasi talenan serta pisau;Backflush dan bersihkan mesin kopi;Pel lantai, buang sampah;Catat suhu setiap kulkas;Hitung uang kasir, bandingkan dengan laporan;Tutup shift di kasir, simpan uang di brankas;Tulis daftar belanja besok;Masukkan kursi luar, cek toilet;Matikan gas, kompor, dan lampu;Kunci pintu dan jendela, nyalakan alarm".split(";"),
                 "แจ้งครัวว่ารับออเดอร์สุดท้าย;ทำให้เย็นเร็ว ปิดฝา ติดวันที่;ทิ้งและจดของเสีย;ทำความสะอาดโต๊ะเตรียม เตา และฮูด;ล้างและฆ่าเชื้อเขียงกับมีด;ล้างย้อนและเช็ดเครื่องชงกาแฟ;ถูพื้น ทิ้งขยะ;จดอุณหภูมิตู้เย็นทุกตู้;นับเงินในลิ้นชัก เทียบกับยอดในระบบ;ปิดกะ เก็บเงินเข้าตู้เซฟ;จดรายการสั่งของพรุ่งนี้;เก็บโต๊ะด้านนอก เช็กห้องน้ำ;ปิดแก๊ส เตา และไฟ;ล็อกประตูหน้าต่าง เปิดสัญญาณกันขโมย".split(";"))


def checklist(l):
    slug = CHECK_SLUG[l]
    n_o, n_c, n_k = tr("Ouverture", "Opening", "Buka", "เปิดร้าน")[l], tr("Fermeture", "Closing", "Tutup", "ปิดร้าน")[l], tr("Caisse", "Till count", "Kas", "เงินสด")[l]
    ini = tr("CM", "SJ", "AY", "ฝน")[l]
    sheets, N = [], 30
    done = tr("Fait", "Done", "Selesai", "เสร็จแล้ว")[l]
    for name, tasks, nex in ((n_o, OPEN_TASKS[l], len(OPEN_TASKS[l])), (n_c, CLOSE_TASKS[l], 12)):
        s = Sheet(name, f"{tr('Check-list', 'Checklist', 'Checklist', 'เช็กลิสต์')[l]} · {name}", tr("Mettez vos initiales dans la case du jour quand la tâche est faite. Changez, ajoutez ou effacez des tâches.", "Write your initials in the day's cell when the task is done. Change, add or delete tasks.", "Tulis paraf di kolom hari saat tugas selesai. Ubah, tambah, atau hapus tugas sesuai tempat Anda.", "ลงชื่อย่อในช่องของวันเมื่อทำเสร็จ แก้ เพิ่ม หรือลบงานได้")[l], [6, 58] + [9] * 7)
        s.head(["#", tr("Tâche", "Task", "Tugas", "งาน")[l]] + DAYS[l])
        last = FIRST + N - 1
        for i in range(N):
            r = FIRST + i
            t = tasks[i] if i < len(tasks) else None
            s.put(f"A{r}", i + 1 if t else "", "cnum", f'IF(B{r}="","",ROW()-{FIRST - 1})')
            s.put(f"B{r}", t, "text")
            for g in range(7):
                s.put(f"{L(2 + g)}{r}", ini if t and g == 0 and i < nex else None, "text")
        r = last + 1
        s.put(f"A{r}", None, "ctext")
        s.put(f"B{r}", done, "ctext")
        for g in range(7):
            c = L(2 + g)
            s.put(f"{c}{r}", nex / len(tasks) if g == 0 else 0, "cpct", f"IF(COUNTA($B{FIRST}:$B{last})=0,0,COUNTIFS($B{FIRST}:$B{last},\"<>\",{c}{FIRST}:{c}{last},\"<>\")/COUNTA($B{FIRST}:$B{last}))")
        s.colour(f"C{r}:I{r}", f"C{r}=1", GREEN)
        s.colour(f"C{r}:I{r}", f"AND(C{r}>0,C{r}<1)", AMBER)
        sheets.append(s)
    k = Sheet(n_k, tr("Comptage de la caisse, une ligne par jour", "Counting the till, one line per day", "Hitung kas, satu baris per hari", "นับเงินสด หนึ่งบรรทัดต่อวัน")[l], WHITE[l], [14, 16, 18, 18, 18, 16, 14, 30])
    k.head(tr(["Jour", "Fond de caisse", "Ventes en espèces (caisse)", "Sorties d'espèces", "Espèces comptées", "Attendu", "Écart", "Explication"], ["Day", "Float", "Cash sales (till report)", "Cash paid out", "Cash counted", "Expected", "Difference", "Reason"], ["Hari", "Modal kas", "Penjualan tunai (laporan kasir)", "Uang keluar", "Uang dihitung", "Seharusnya", "Selisih", "Alasan"], ["วัน", "เงินทอนตั้งต้น", "ยอดขายเงินสด (จากระบบ)", "เงินสดจ่ายออก", "เงินที่นับได้", "ควรมี", "ส่วนต่าง", "สาเหตุ"])[l])
    v = tr((150, 412.5, 20, 540.5), (300, 684, 25, 959), (500000, 1850000, 100000, 2245000), (1000, 4250, 200, 5030))[l]
    for g in range(7):
        r, d = FIRST + g, v if g == 0 else (None,) * 4
        k.put(f"A{r}", DAYS[l][g], "text")
        for c, x in zip("BCDE", d):
            k.put(f"{c}{r}", x, "money")
        k.put(f"F{r}", v[0] + v[1] - v[2] if g == 0 else "", "cmoney", f'IF(B{r}="","",B{r}+C{r}-D{r})')
        k.put(f"G{r}", round(v[3] - v[0] - v[1] + v[2], 2) if g == 0 else "", "cmoney", f'IF(OR(F{r}="",E{r}=""),"",ROUND(E{r}-F{r},2))')
        k.put(f"H{r}", None, "text")
    k.colour("G5:G11", 'AND(G5<>"",SUM(G5)<>0)', RED)
    k.colour("G5:G11", 'AND(G5<>"",SUM(G5)=0)', GREEN)
    lines = tr(["Lisez les deux listes avec votre équipe et adaptez-les : ajoutez vos machines, effacez ce qui ne vous concerne pas.", "Une personne par liste et par jour. Elle met ses initiales, pas une croix : on sait à qui poser la question.", "La ligne Fait passe au vert quand tout est coché.", "Dans Caisse, écrivez le fond, les ventes en espèces et l'argent compté. L'écart se calcule tout seul.", "Copiez le fichier chaque lundi, ou imprimez le PDF et affichez-le près de la porte de service."],
               ["Read both lists with your team and adapt them: add your machines, delete what does not apply.", "One person per list per day. They write initials, not a tick, so you know who to ask.", "The Done line turns green when everything is signed.", "On Till count, write the float, cash sales and counted cash. The difference is calculated.", "Copy the file each Monday, or print the PDF and hang it by the staff door."],
               ["Baca kedua daftar bersama tim dan sesuaikan: tambah alat Anda, hapus yang tidak perlu.", "Satu orang per daftar per hari. Tulis paraf, bukan centang, supaya jelas siapa yang mengerjakan.", "Baris Selesai menjadi hijau saat semua sudah diparaf.", "Di sheet Kas, isi modal, penjualan tunai, dan uang yang dihitung. Selisih terhitung otomatis.", "Salin file setiap Senin, atau cetak PDF dan tempel di dekat pintu karyawan."],
               ["อ่านทั้งสองรายการกับทีมแล้วปรับให้เข้ากับร้าน เพิ่มเครื่องของคุณ ลบสิ่งที่ไม่ใช้", "หนึ่งคนต่อหนึ่งรายการต่อวัน ลงชื่อย่อ ไม่ใช่แค่ติ๊ก จะได้รู้ว่าถามใคร", "แถวเสร็จแล้วจะเป็นสีเขียวเมื่อลงชื่อครบ", "ในหน้าเงินสด ใส่เงินทอนตั้งต้น ยอดขายเงินสด และเงินที่นับได้ ส่วนต่างคำนวณให้เอง", "คัดลอกไฟล์ทุกวันจันทร์ หรือพิมพ์ PDF ติดไว้ใกล้ประตูพนักงาน"])[l]
    file = f"{slug}.xlsx"
    save(file, [*sheets, k, help_sheet(l, lines, slug)])
    o, c = OPEN_TASKS[l], CLOSE_TASKS[l]
    preview(slug, file, [n_o, n_c, n_k, HELP[l]], f"{n_o} / {n_c}", [n_o, n_c], [[o[i], c[i]] for i in (0, 1, 3, 9, 10, 12)], f"{slug}.pdf")


# ── 9. Profit and loss, month by month ──────────────────────────────────────
PNL_SLUG = tr("tableau-de-bord-restaurant-excel", "restaurant-profit-and-loss-template", "laporan-keuangan-cafe-excel", "restaurant-profit-and-loss-template-th")


def pnl(l):
    slug = PNL_SLUG[l]
    n_m, n_d = tr("Mois par mois", "Month by month", "Per bulan", "รายเดือน")[l], tr("Tableau de bord", "Dashboard", "Dashboard", "แดชบอร์ด")[l]
    mul = tr(1, 1.8, 4000, 25)[l]
    G = tr((("Ventes", ["Repas sur place", "Boissons", "Vente à emporter et livraison"]), ("Achats consommés", ["Nourriture", "Boissons", "Emballages"]), ("Personnel", ["Salaires bruts", "Charges patronales", "Extras"]), ("Autres charges", ["Loyer et charges", "Énergie et eau", "Commissions (livraison, carte)", "Assurances et comptable", "Logiciels et téléphone", "Entretien et réparations", "Publicité", "Intérêts d'emprunt"])),
           (("Sales", ["Dine-in food", "Drinks", "Takeaway and delivery"]), ("Cost of goods sold", ["Food", "Drinks", "Packaging"]), ("Labour", ["Wages", "Super, leave and payroll taxes", "Casual staff"]), ("Other costs", ["Rent and outgoings", "Power, gas and water", "Commissions (delivery, card)", "Insurance and accounting", "Software and phone", "Repairs and maintenance", "Marketing", "Loan interest"])),
           (("Pendapatan", ["Makanan (makan di tempat)", "Minuman", "Take away dan ojek online"]), ("HPP (bahan terpakai)", ["Bahan makanan", "Bahan minuman", "Kemasan"]), ("Karyawan", ["Gaji", "THR dan BPJS", "Tenaga harian"]), ("Biaya operasional", ["Sewa tempat", "Listrik, air, gas", "Komisi aplikasi dan QRIS", "Pajak dan izin", "Aplikasi dan internet", "Perbaikan alat", "Promosi", "Bunga pinjaman"])),
           (("รายได้", ["อาหาร (ทานที่ร้าน)", "เครื่องดื่ม", "กลับบ้านและเดลิเวอรี"]), ("ต้นทุนขาย", ["วัตถุดิบอาหาร", "วัตถุดิบเครื่องดื่ม", "บรรจุภัณฑ์"]), ("พนักงาน", ["เงินเดือน", "ประกันสังคมและสวัสดิการ", "พนักงานรายวัน"]), ("ค่าใช้จ่ายอื่น", ["ค่าเช่า", "ค่าน้ำ ค่าไฟ แก๊ส", "ค่าคอมมิชชัน (เดลิเวอรี บัตร)", "ประกันและบัญชี", "ซอฟต์แวร์และอินเทอร์เน็ต", "ซ่อมบำรุง", "การตลาด", "ดอกเบี้ยเงินกู้"])))[l]
    base = [[14000, 6000, 3000], [5200, 1400, 260], [5600, 1500, 400], [2600, 780, 720, 380, 140, 200, 150, 110]]
    grow = [1, 0.94, 1.08]
    rnd = tr(10, 10, 10000, 100)[l]
    val = lambda g, i, m: round(base[g][i] * mul * (grow[m] if g != 3 or i in (1, 2) else 1) / rnd) * rnd
    s = Sheet(n_m, tr("Résultat mois par mois, hors taxe", "Profit and loss by month, excluding tax", "Laporan laba rugi per bulan", "งบกำไรขาดทุนรายเดือน (ก่อนภาษี)")[l], tr("Tapez vos montants hors taxe, un mois par colonne. Changez les noms des lignes si besoin.", "Type your amounts excluding tax, one month per column. Rename lines if you need to.", "Isi angka Anda, satu bulan per kolom. Nama baris boleh diganti.", "กรอกยอดก่อนภาษี หนึ่งเดือนต่อคอลัมน์ เปลี่ยนชื่อบรรทัดได้")[l], [34] + [15 if l == "id" else 12] * 12 + [17 if l == "id" else 14, 12])
    yr, share = tr(("Année", "% des ventes"), ("Year", "% of sales"), ("Setahun", "% dari omzet"), ("ทั้งปี", "% ของยอดขาย"))[l]
    s.head([str(YEAR)] + [x[:9] if l != "th" else x for x in MONTHS[l]] + [yr, share])
    TOT = tr("Total", "Total", "Total", "รวม")[l]
    r, tot_rows, tv = FIRST, [], []
    for g, (gname, items) in enumerate(G):
        s.put(f"A{r}", gname, "chead")
        for c in range(1, 15):
            s.put(f"{L(c)}{r}", None, "chead")
        r += 1
        a = r
        for i, it in enumerate(items):
            s.put(f"A{r}", it, "text")
            for m in range(12):
                s.put(f"{L(1 + m)}{r}", val(g, i, m) if m < 3 else None, "money")
            y = sum(val(g, i, m) for m in range(3))
            s.put(f"N{r}", y, "cmoney", f"SUM(B{r}:M{r})")
            tv.append((r, y))
            r += 1
        tot_rows.append(r)
        s.put(f"A{r}", f"{TOT} · {gname}", "ctext")
        for m in range(12):
            s.put(f"{L(1 + m)}{r}", sum(val(g, i, m) for i in range(len(items))) if m < 3 else 0, "cmoney", f"SUM({L(1 + m)}{a}:{L(1 + m)}{r - 1})")
        y = sum(val(g, i, m) for i in range(len(items)) for m in range(3))
        s.put(f"N{r}", y, "cmoney", f"SUM(B{r}:M{r})")
        tv.append((r, y))
        r += 1
    S_, C_, P_, O_ = tot_rows
    T = lambda g, m: sum(val(g, i, m) for i in range(len(G[g][1])))
    gross, res = tr(("Marge brute", "Résultat"), ("Gross profit", "Profit"), ("Laba kotor", "Laba bersih"), ("กำไรขั้นต้น", "กำไรสุทธิ"))[l]
    R1, R2 = r, r + 1
    for rr, nm, fm, fn in ((R1, gross, "{c}%d-{c}%d" % (S_, C_), lambda m: T(0, m) - T(1, m)), (R2, res, "{c}%d-{c}%d-{c}%d-{c}%d" % (S_, C_, P_, O_), lambda m: T(0, m) - T(1, m) - T(2, m) - T(3, m))):
        s.put(f"A{rr}", nm, "chead")
        for m in range(12):
            s.put(f"{L(1 + m)}{rr}", fn(m) if m < 3 else 0, "cmoney", fm.format(c=L(1 + m)))
        y = sum(fn(m) for m in range(3))
        s.put(f"N{rr}", y, "cmoney", f"SUM(B{rr}:M{rr})")
        tv.append((rr, y))
    sy = dict(tv)[S_]
    for rr, y in tv:
        s.put(f"O{rr}", y / sy, "cpct", f'IF($N${S_}=0,"",N{rr}/$N${S_})')
    s.colour(f"B{R2}:N{R2}", f"B{R2}<0", RED)
    s.colour(f"B{R2}:N{R2}", f"B{R2}>0", GREEN)

    # dashboard for one chosen month
    d = Sheet(n_d, tr("Tableau de bord du mois", "Dashboard of the month", "Dashboard bulan ini", "แดชบอร์ดประจำเดือน")[l], tr("Choisissez le mois en B4 et vos objectifs en colonne E. Le reste se calcule.", "Choose the month in B4 and your targets in column E. The rest is calculated.", "Pilih bulan di B4 dan target Anda di kolom E. Sisanya dihitung otomatis.", "เลือกเดือนที่ B4 และใส่เป้าหมายในคอลัมน์ E ที่เหลือคำนวณให้")[l], [36, 18, 18, 18, 18, 20], freeze=False)
    mlist = [x[:9] if l != "th" else x for x in MONTHS[l]]
    d.put("A4", tr("Mois", "Month", "Bulan", "เดือน")[l], "ctext")
    d.put("B4", mlist[2], "text")
    d.options("B4", f"'{n_m}'!$B$4:$M$4")
    idx = f"MATCH($B$4,'{n_m}'!$B$4:$M$4,0)"
    d.head(tr(["Indicateur", "Ce mois", "Mois précédent", "% des ventes", "Votre objectif", "Verdict"], ["Figure", "This month", "Month before", "% of sales", "Your target", "Verdict"], ["Angka", "Bulan ini", "Bulan sebelumnya", "% dari omzet", "Target Anda", "Status"], ["ตัวเลข", "เดือนนี้", "เดือนก่อน", "% ของยอดขาย", "เป้าของคุณ", "ผล"])[l], 6)
    ok, bad = tr(("Dans l'objectif", "À regarder"), ("On target", "Look into it"), ("Sesuai target", "Perlu dicek"), ("ตามเป้า", "ต้องดู"))[l]
    prime = tr("Achats + personnel", "Prime cost (goods + labour)", "Prime cost (HPP + karyawan)", "ต้นทุนหลัก (วัตถุดิบ + พนักงาน)")[l]
    row = lambda x: f"'{n_m}'!$B${x}:$M${x}"
    IND = [(G[0][0], [S_], lambda m: T(0, m), None, 0), (G[1][0], [C_], lambda m: T(1, m), 0.3, 1), (G[2][0], [P_], lambda m: T(2, m), 0.33, 1), (prime, [C_, P_], lambda m: T(1, m) + T(2, m), 0.63, 1), (G[3][0], [O_], lambda m: T(3, m), 0.25, 1), (res, [R2], lambda m: T(0, m) - T(1, m) - T(2, m) - T(3, m), 0.1, -1)]
    out = []
    for i, (nm, rs, fn, goal, sense) in enumerate(IND):
        r = 7 + i
        get = lambda off: "+".join(f"INDEX({row(x)},1,{idx}{off})" for x in rs)
        d.put(f"A{r}", nm, "ctext")
        d.put(f"B{r}", fn(2), "cmoney", get(""))
        d.put(f"C{r}", fn(1), "cmoney", f'IF({idx}=1,"",{get("-1")})')
        sh = fn(2) / T(0, 2)
        d.put(f"D{r}", sh, "cpct", f'IF(SUM($B$7)=0,"",B{r}/$B$7)')
        d.put(f"E{r}", goal, "pct" if goal else "ctext")
        v = "" if not goal else (ok if (sh <= goal if sense == 1 else sh >= goal) else bad)
        d.put(f"F{r}", v, "ctext", None if not goal else f'IF(OR(D{r}="",E{r}=""),"",IF(D{r}{"<=" if sense == 1 else ">="}E{r},"{ok}","{bad}"))')
        out.append([nm, money(fn(2), l, 0), pct(sh, l) if i else "", v])
    d.colour("F7:F12", f'F7="{bad}"', RED)
    d.colour("F7:F12", f'F7="{ok}"', GREEN)
    lines = tr(["Prenez vos ventes dans la caisse et vos achats dans les factures, tous deux hors taxe. Un mois par colonne.", "Achats consommés : stock au début du mois, plus achats, moins stock à la fin. Sans inventaire, tapez les achats.", "Dans Tableau de bord, choisissez le mois. Les objectifs déjà inscrits sont des exemples : mettez les vôtres.", "Remplissez le fichier avant le 10 du mois suivant. Un chiffre vieux de trois mois ne sert plus à décider.", "Ce fichier sert à piloter. Il ne remplace ni les comptes ni les déclarations de votre expert-comptable."],
               ["Take sales from your till and purchases from your invoices, both excluding tax. One month per column.", "Cost of goods sold: stock at the start of the month, plus purchases, minus stock at the end. No stock count? Type the purchases.", "On Dashboard, choose the month. The targets already there are examples: type your own.", "Fill it in before the 10th of the next month. A three-month-old number no longer helps you decide.", "This file is for running the business. It does not replace your accountant's books or tax returns."],
               ["Ambil penjualan dari kasir dan belanja dari nota. Satu bulan per kolom.", "HPP: stok awal bulan, tambah belanja, kurangi stok akhir. Kalau belum stock opname, isi total belanja bahan.", "Di Dashboard, pilih bulannya. Target yang sudah terisi hanya contoh: ganti dengan target Anda.", "Isi sebelum tanggal 10 bulan berikutnya. Angka tiga bulan lalu sudah terlambat untuk mengambil keputusan.", "File ini untuk mengelola usaha. Bukan pengganti pembukuan resmi atau laporan pajak."],
               ["เอายอดขายจากระบบขาย และยอดซื้อจากใบเสร็จ ใช้ยอดก่อนภาษีทั้งคู่ หนึ่งเดือนต่อคอลัมน์", "ต้นทุนขาย: สต็อกต้นเดือน บวกยอดซื้อ ลบสต็อกปลายเดือน ถ้าไม่ได้นับสต็อกให้ใส่ยอดซื้อ", "ในแดชบอร์ด เลือกเดือน เป้าที่ใส่ไว้เป็นตัวอย่าง ให้ใส่ของคุณเอง", "กรอกก่อนวันที่ 10 ของเดือนถัดไป ตัวเลขเก่าสามเดือนช่วยตัดสินใจไม่ได้แล้ว", "ไฟล์นี้ใช้บริหารร้าน ไม่ได้แทนบัญชีหรือการยื่นภาษีของผู้ทำบัญชี"])[l]
    file = f"{slug}.xlsx"
    save(file, [d, s, help_sheet(l, lines, slug)])
    preview(slug, file, [n_d, n_m, HELP[l]], f"{n_d} · {mlist[2]}", tr(["Indicateur", "Ce mois", "% des ventes", "Verdict"], ["Figure", "This month", "% of sales", "Verdict"], ["Angka", "Bulan ini", "% dari omzet", "Status"], ["ตัวเลข", "เดือนนี้", "% ของยอดขาย", "ผล"])[l], out)


# ── 10. Drink costing ───────────────────────────────────────────────────────
DRINK_SLUG = tr("fiche-technique-cocktail-excel", "drink-costing-template", "template-hpp-minuman", "drink-costing-template-th")


def drinks(l):
    slug = DRINK_SLUG[l]
    n_b, n_d, n_g = tr("Produits", "Products", "Bahan", "วัตถุดิบ")[l], tr("Boissons", "Drinks", "Minuman", "เครื่องดื่ม")[l], tr("Au verre", "By the glass", "Per gelas", "ขายเป็นแก้ว")[l]
    B = tr([("Rhum blanc", 16, 700), ("Jus de citron vert", 6, 1000), ("Sirop de sucre", 4, 1000), ("Eau gazeuse", 0.6, 1000), ("Vodka", 14, 700), ("Bière de gingembre", 2.4, 1000)],
           [("Vodka", 42, 700), ("Coffee liqueur", 38, 700), ("Espresso", 1.1, 60), ("Sugar syrup", 6, 1000), ("Milk", 2.4, 1000)],
           [("Espresso", 5600, 40), ("Susu UHT", 20000, 1000), ("Gula aren cair", 45000, 1000), ("Teh (seduh)", 6000, 3000), ("Gula cair", 18000, 1000)],
           [("เอสเปรสโซ", 9, 45), ("นมสด", 50, 1000), ("นมข้นหวาน", 28, 380), ("ไซรัปน้ำตาล", 45, 1000), ("ชาไทย (ชงแล้ว)", 24, 1000)])[l]
    DR = tr([("Mojito", [(0, 50), (1, 25), (2, 20), (3, 60)], 0.35, 9), ("Moscow mule", [(4, 50), (1, 15), (5, 120)], 0.2, 9.5)],
            [("Espresso martini", [(0, 40), (1, 20), (2, 30), (3, 10)], 0.15, 21), ("Flat white", [(2, 60), (4, 130)], 0.22, 5.5)],
            [("Es kopi susu gula aren", [(0, 40), (1, 120), (2, 25)], 1700, 22000), ("Es teh jumbo", [(3, 400), (4, 40)], 1200, 6000)],
            [("ลาเต้เย็น", [(0, 45), (1, 120), (2, 20)], 6, 65), ("ชาไทยเย็น", [(4, 180), (2, 30), (1, 30)], 6, 45)])[l]
    tax, goal = tr((0.2, 0.22), (0.1, 0.25), (0, 0.35), (0.07, 0.3))[l]
    NB, ND, K = 120, 40, 6
    bl, dl = FIRST + NB - 1, FIRST + ND - 1
    s = Sheet(n_b, tr("Prix d'achat de vos produits", "What your products cost", "Harga beli bahan minuman", "ราคาซื้อวัตถุดิบ")[l], WHITE[l], [32, 18, 18, 20, 18])
    s.head(tr(["Produit", "Prix d'achat HT", "Contenu (ml)", "Perte (mousse, fond)", "Coût des 10 ml"], ["Product", "Price ex tax", "Contains (ml)", "Loss (foam, dregs)", "Cost per 10 ml"], ["Bahan", "Harga beli", "Isi (ml atau g)", "Terbuang", "Biaya per 10 ml"], ["วัตถุดิบ", "ราคาซื้อ", "ปริมาณ (ml)", "ส่วนที่เสีย", "ต้นทุนต่อ 10 ml"])[l])
    for i in range(NB):
        r, d = FIRST + i, B[i] if i < len(B) else (None,) * 3
        s.put(f"A{r}", d[0], "text"); s.put(f"B{r}", d[1], "money"); s.put(f"C{r}", d[2], "num"); s.put(f"D{r}", None, "pct")
        s.put(f"E{r}", d[1] / d[2] * 10 if d[0] else "", "cunit", f'IF(OR(B{r}="",SUM(C{r})=0),"",B{r}/C{r}/(1-D{r})*10)')
    names, unit = f"'{n_b}'!$A${FIRST}:$A${bl}", f"'{n_b}'!$E${FIRST}:$E${bl}"
    p = Sheet(n_d, tr("Vos boissons, une ligne chacune", "Your drinks, one line each", "Minuman Anda, satu baris per menu", "เครื่องดื่มของคุณ บรรทัดละเมนู")[l], tr("Choisissez jusqu'à six produits et tapez les ml. Taxe et objectif : à droite, en X4 et X6.", "Choose up to six products and type the ml. Tax and target are on the right, in X4 and X6.", "Pilih sampai enam bahan dan ketik ml. Pajak dan target ada di kanan, di X4 dan X6.", "เลือกได้หกอย่างแล้วพิมพ์ ml ภาษีและเป้าอยู่ด้านขวา ที่ X4 และ X6")[l], [28] + [18, 7] * K + [13, 13, 13, 13, 12, 13, 13, 3, 26, 12])
    H = tr(["Boisson", "Produit", "ml", "Déco, paille, glace", "Coût total", "Prix de vente TTC", "Marge brute HT", "Coût / prix HT", "Coefficient", "Prix conseillé TTC"], ["Drink", "Product", "ml", "Garnish, ice, cup", "Total cost", "Price incl. tax", "Gross margin ex tax", "Pour cost", "Multiplier", "Suggested price incl. tax"], ["Minuman", "Bahan", "ml", "Cup, es, sedotan", "HPP per gelas", "Harga jual", "Laba kotor", "HPP / harga", "Kelipatan", "Saran harga jual"], ["เมนู", "วัตถุดิบ", "ml", "แก้ว น้ำแข็ง หลอด", "ต้นทุนต่อแก้ว", "ราคาขาย (รวมภาษี)", "กำไรขั้นต้น", "ต้นทุน / ราคา", "กี่เท่าของต้นทุน", "ราคาแนะนำ (รวมภาษี)"])[l]
    p.head([H[0]] + [x for i in range(1, K + 1) for x in (f"{H[1]} {i}", H[2])] + H[3:])
    # settings sit right of the table: W label, X value
    p.put("W4", tr("Taux de TVA", "Tax rate (GST, VAT)", "Pajak dalam harga jual", "ภาษีมูลค่าเพิ่ม")[l], "ctext"); p.put("X4", tax, "pct")
    p.put("W6", tr("Objectif : coût / prix HT", "Target pour cost", "Target HPP", "เป้าต้นทุน")[l], "ctext"); p.put("X6", goal, "pct")
    out = []
    for i in range(ND):
        r, d = FIRST + i, DR[i] if i < len(DR) else None
        p.put(f"A{r}", d[0] if d else None, "text")
        for k in range(K):
            x = d[1][k] if d and k < len(d[1]) else None
            p.put(f"{L(1 + 2 * k)}{r}", B[x[0]][0] if x else None, "text")
            p.put(f"{L(2 + 2 * k)}{r}", x[1] if x else None, "num")
        p.put(f"N{r}", d[2] if d else None, "money")
        c = sum(B[a][1] / B[a][2] * m for a, m in d[1]) + d[2] if d else ""
        one = "+".join(f'IF({L(1 + 2 * k)}{r}="",0,IFERROR(INDEX({unit},MATCH({L(1 + 2 * k)}{r},{names},0))/10*{L(2 + 2 * k)}{r},0))' for k in range(K))
        net = d[3] / (1 + tax) if d else ""
        p.put(f"O{r}", c, "cmoney", f'IF($A{r}="","",{one}+N{r})')
        p.put(f"P{r}", d[3] if d else None, "money")
        no = f'OR($A{r}="",SUM(P{r})=0,SUM(O{r})=0)'
        p.put(f"Q{r}", net - c if d else "", "cmoney", f'IF({no},"",P{r}/(1+$X$4)-O{r})')
        p.put(f"R{r}", c / net if d else "", "cpct", f'IF({no},"",O{r}/(P{r}/(1+$X$4)))')
        p.put(f"S{r}", round(net / c, 1) if d else "", "cnum", f'IF({no},"",ROUND(P{r}/(1+$X$4)/O{r},1))')
        p.put(f"T{r}", c / goal * (1 + tax) if d else "", "cmoney", f'IF(SUM(O{r})=0,"",O{r}/$X$6*(1+$X$4))')
        if d:
            out.append([d[0], money(c, l), money(d[3], l), pct(c / net, l), money(net - c, l)])
    for k in range(K):
        p.options(f"{L(1 + 2 * k)}{FIRST}:{L(1 + 2 * k)}{dl}", names)
    p.colour(f"R{FIRST}:R{dl}", f'AND(R{FIRST}<>"",SUM(R{FIRST})>$X$6)', RED)
    p.colour(f"R{FIRST}:R{dl}", f'AND(R{FIRST}<>"",SUM(R{FIRST})<=$X$6)', GREEN)
    g = Sheet(n_g, tr("Vin, bière, jus : combien de verres dans une bouteille", "Wine, beer, juice: how many glasses in a bottle", "Botol, galon, teko: jadi berapa gelas", "หนึ่งขวดได้กี่แก้ว")[l], WHITE[l], [30, 16, 16, 16, 16, 16, 18, 16])
    g.head(tr(["Bouteille ou fût", "Prix d'achat HT", "Contenu (ml)", "Verre servi (ml)", "Verres par bouteille", "Coût du verre", "Prix du verre TTC", "Coût / prix HT"], ["Bottle or keg", "Price ex tax", "Contains (ml)", "Glass served (ml)", "Glasses per bottle", "Cost per glass", "Glass price incl. tax", "Pour cost"], ["Botol atau galon", "Harga beli", "Isi (ml)", "Isi per gelas (ml)", "Jadi berapa gelas", "Biaya per gelas", "Harga jual per gelas", "HPP / harga"], ["ขวดหรือถัง", "ราคาซื้อ", "ปริมาณ (ml)", "ต่อแก้ว (ml)", "ได้กี่แก้ว", "ต้นทุนต่อแก้ว", "ราคาต่อแก้ว", "ต้นทุน / ราคา"])[l])
    GL = tr([("Côtes-du-rhône 75 cl", 6.5, 750, 125, 5), ("Fût de bière 30 L", 78, 30000, 250, 4)], [("House white 750 ml", 11, 750, 150, 12), ("Pale ale keg 50 L", 290, 50000, 425, 11)], [("Jus jeruk 1 L", 32000, 1000, 250, 18000), ("Teh galon 10 L", 20000, 10000, 400, 6000)], [("น้ำส้มคั้น 1 L", 90, 1000, 200, 55), ("ชามะนาว 5 L", 120, 5000, 250, 35)])[l]
    for i in range(30):
        r, d = FIRST + i, GL[i] if i < len(GL) else (None,) * 5
        for c, x, st in zip("ABCDG", d, ("text", "money", "num", "num", "money")):
            g.put(f"{c}{r}", x, st)
        n = int(d[2] / d[3]) if d[0] else ""
        g.put(f"E{r}", n, "cnum", f'IF(OR(SUM(C{r})=0,SUM(D{r})=0),"",INT(C{r}/D{r}))')
        g.put(f"F{r}", d[1] / n if d[0] else "", "cmoney", f'IF(OR(E{r}="",SUM(E{r})=0,B{r}=""),"",B{r}/E{r})')
        g.put(f"H{r}", d[1] / n / (d[4] / (1 + tax)) if d[0] else "", "cpct", f"IF(OR(F{r}=\"\",SUM(G{r})=0),\"\",F{r}/(G{r}/(1+'{n_d}'!$X$4)))")
    g.colour("H5:H34", f"AND(H5<>\"\",SUM(H5)>'{n_d}'!$X$6)", RED)
    g.colour("H5:H34", f"AND(H5<>\"\",SUM(H5)<='{n_d}'!$X$6)", GREEN)
    lines = tr(["Dans Produits, tapez une fois chaque bouteille : prix d'achat hors taxe et contenu en ml. 70 cl = 700 ml.", "Dans Boissons, une ligne par recette. Choisissez les produits et tapez les ml servis.", "Ajoutez la déco, la paille et la glace : quelques centimes, mais à chaque verre.", "Réglez la TVA et votre objectif à droite du tableau. L'alcool et les boissons sans alcool n'ont pas toujours le même taux : faites deux fichiers si besoin.", "Quand un fournisseur change son prix, corrigez Produits. Toutes les boissons suivent."],
               ["On Products, enter each bottle once: price excluding tax and contents in ml. 70 cl = 700 ml.", "On Drinks, one line per recipe. Choose the products and type the ml you pour.", "Add garnish, ice, straw or cup: small change, but on every drink.", "Set the tax rate and your target to the right of the table.", "When a supplier changes a price, correct it on Products. Every drink follows."],
               ["Di sheet Bahan, isi setiap bahan satu kali: harga beli dan isinya dalam ml. Untuk bubuk, pakai gram.", "Di sheet Minuman, satu baris per menu. Pilih bahan dan ketik takaran per gelas.", "Tambahkan cup, tutup, sedotan, dan es batu: kecil, tapi keluar di setiap gelas.", "Atur target HPP di sebelah kanan tabel. Isi pajak hanya kalau harga jual sudah termasuk pajak.", "Saat harga susu atau gula naik, ubah di sheet Bahan. Semua menu ikut berubah."],
               ["ในหน้าวัตถุดิบ ใส่แต่ละอย่างครั้งเดียว: ราคาซื้อและปริมาณเป็น ml ถ้าเป็นผงให้ใช้กรัม", "ในหน้าเครื่องดื่ม หนึ่งบรรทัดต่อหนึ่งสูตร เลือกวัตถุดิบและพิมพ์ปริมาณต่อแก้ว", "ใส่ค่าแก้ว ฝา หลอด และน้ำแข็งด้วย เล็กน้อยแต่จ่ายทุกแก้ว", "ตั้งภาษีและเป้าต้นทุนที่ด้านขวาของตาราง ถ้าไม่ได้จดทะเบียนภาษีมูลค่าเพิ่มให้ใส่ 0%", "เมื่อราคานมหรือเมล็ดกาแฟเปลี่ยน แก้ที่หน้าวัตถุดิบ ทุกเมนูจะเปลี่ยนตาม"])[l]
    file = f"{slug}.xlsx"
    save(file, [s, p, g, help_sheet(l, lines, slug)])
    preview(slug, file, [n_b, n_d, n_g, HELP[l]], n_d, [H[0], H[4], H[5], H[7], H[6]], out)


# ── printable forms (HTML, printed to PDF) ──────────────────────────────────
# ── 11. Opening rules: permits, with dates counted back from the opening ────
RULES_SLUG = tr("autorisations-ouvrir-restaurant", "licences-to-open-a-cafe-australia", "izin-usaha-cafe", "restaurant-licence-thailand-th")
# (step, where, days before the opening) — the days are a planning margin, except where the help sheet says otherwise.
RULES = {
    "fr": [("Demander si les travaux, l'enseigne ou la terrasse exigent une autorisation", "Mairie", 120), ("Vérifier que le bail et le règlement de copropriété acceptent un restaurant", "Bailleur, syndic", 120), ("Immatriculer l'entreprise", "Guichet unique des formalités", 60),
           ("Suivre la formation au permis d'exploitation (20 h, sur 3 jours au moins)", "Organisme agréé", 45), ("Former une personne à l'hygiène alimentaire (14 h)", "Organisme de formation", 45), ("Assurer le local, le matériel et la responsabilité civile", "Assureur", 30),
           ("Déclarer la licence de boissons (15 jours avant au plus tard)", "Mairie, ou préfecture de police à Paris", 20), ("Déclarer les denrées d'origine animale (avant l'ouverture)", "Service vétérinaire du département", 15), ("Demander l'autorisation de diffuser de la musique", "SACEM et SPRE", 15),
           ("Afficher prix, origine des viandes, allergènes et protection des mineurs", "Dans le restaurant", 3)],
    "en": [("Ask if the address can be used as a food business, and if building work needs approval", "Local council", 120), ("Apply for a liquor licence, if you will serve alcohol", "State or territory liquor regulator", 120), ("Register the business and get an ABN", "Australian Business Register", 90),
           ("Send the kitchen plans and ask about the fit-out rules (Standard 3.2.3)", "Local council", 60), ("Appoint a food safety supervisor with a certificate", "Registered training organisation", 45), ("Ask for a footpath dining permit, if you want outdoor tables", "Local council", 45),
           ("Notify, register or license the food business before you start", "Local council (health department in ACT and NT)", 30), ("Take out insurance, including workers compensation", "Insurer, state scheme", 30), ("Get a licence to play music", "OneMusic Australia", 21), ("Train every food handler and keep the record", "Your business", 7)],
    "id": [("Periksa apakah lokasi boleh dipakai untuk usaha makanan", "Pemilik, kelurahan, dinas tata ruang", 90), ("Daftar NIB dengan KBLI yang tepat (56101 restoran, 56303 kafe)", "oss.go.id", 60), ("Ajukan sertifikat halal", "BPJPH atau LPH", 60),
           ("Penuhi Sertifikat Standar sesuai tingkat risiko di OSS", "oss.go.id dan dinas terkait", 45), ("Minta pemeriksaan laik higiene sanitasi", "Dinas Kesehatan", 45), ("Daftarkan usaha untuk pajak makanan dan minuman", "Badan pendapatan daerah", 30),
           ("Daftarkan karyawan ke BPJS", "BPJS Kesehatan dan Ketenagakerjaan", 14), ("Urus royalti musik kalau memutar lagu", "LMKN", 14), ("Pasang daftar harga dalam rupiah, jelas sudah atau belum termasuk pajak", "Di kafe", 3)],
    "th": [("ตรวจว่าอาคารและสัญญาเช่าใช้เปิดร้านอาหารได้", "เจ้าของอาคาร เขต เทศบาล หรือ อบต.", 90), ("จดทะเบียนธุรกิจหรือนิติบุคคล", "กรมพัฒนาธุรกิจการค้า หรือสำนักงานเขต", 60), ("ขอใบอนุญาต (พื้นที่เกิน 200 ตร.ม.) หรือหนังสือรับรองการแจ้ง (ไม่เกิน 200 ตร.ม.)", "สำนักงานเขต เทศบาล หรือ อบต.", 45),
           ("อบรมผู้สัมผัสอาหารและขอใบรับรองแพทย์", "หน่วยอบรมที่ท้องถิ่นรับรอง", 30), ("ขอใบอนุญาตขายสุรา ถ้าขายเครื่องดื่มแอลกอฮอล์", "กรมสรรพสามิต", 30), ("ยื่นภาษีป้าย", "สำนักงานเขต เทศบาล หรือ อบต.", 15),
           ("ขออนุญาตใช้เพลง ถ้าเปิดเพลงในร้าน", "ผู้จัดเก็บค่าลิขสิทธิ์", 15), ("ขึ้นทะเบียนนายจ้าง", "สำนักงานประกันสังคม", 7), ("ติดป้ายราคาและค่าบริการให้เห็นชัด", "ในร้าน", 3)],
}


def rules(l):
    slug = RULES_SLUG[l]
    n_s, n_r = tr("Démarches", "Steps", "Langkah", "ขั้นตอน")[l], tr("Renouvellements", "Renewals", "Perpanjangan", "การต่ออายุ")[l]
    st = tr(["Fait", "En retard", "À faire maintenant", "Plus tard"], ["Done", "Late", "Do it now", "Later"], ["Selesai", "Terlambat", "Kerjakan sekarang", "Nanti"], ["เสร็จแล้ว", "เกินกำหนด", "ต้องทำตอนนี้", "ภายหลัง"])[l]
    opening_day, N = D(2027, 6, 7), 40
    last = FIRST + N - 1
    s = Sheet(n_s, tr("Démarches avant l'ouverture", "Steps before opening day", "Langkah sebelum buka", "ขั้นตอนก่อนเปิดร้าน")[l], tr("Tapez votre date d'ouverture en B3 : toutes les dates limites suivent.", "Type your opening date in B3: every deadline follows.", "Ketik tanggal buka di B3: semua batas waktu mengikuti.", "พิมพ์วันเปิดร้านใน B3 แล้วกำหนดเวลาทั้งหมดจะเปลี่ยนตาม")[l], [64, 42, 15, 15, 15, 20, 28])
    s.put("A3", tr("Date d'ouverture", "Opening date", "Tanggal buka", "วันเปิดร้าน")[l], "ctext")
    s.put("B3", opening_day, "date")
    head = tr(["Démarche", "Où", "Jours avant", "À faire avant le", "Fait le", "Statut", "Numéro, contact, note"], ["Step", "Where", "Days before", "Do it by", "Done on", "Status", "Number, contact, note"], ["Langkah", "Di mana", "Hari sebelumnya", "Paling lambat", "Selesai tanggal", "Status", "Nomor, kontak, catatan"], ["ขั้นตอน", "ติดต่อที่", "ล่วงหน้า (วัน)", "ทำภายใน", "เสร็จวันที่", "สถานะ", "เลขที่ ผู้ติดต่อ หมายเหตุ"])[l]
    s.head(head)
    out, today = [], D(2026, 12, 30)
    for i in range(N):
        r, d = FIRST + i, RULES[l][i] if i < len(RULES[l]) else None
        for c, v, sty in zip("ABC", d or (None,) * 3, ("text", "text", "num")):
            s.put(f"{c}{r}", v, sty)
        by = opening_day - dt.timedelta(d[2]) if d else ""
        done = D(2026, 12, 28) if i == 1 else None
        state = "" if not d else st[0] if done else st[1] if today > by else st[2] if (by - today).days <= 14 else st[3]
        s.put(f"D{r}", by, "cdate", f'IF(OR(C{r}="",$B$3=""),"",$B$3-C{r})')
        s.put(f"E{r}", done, "date")
        s.put(f"F{r}", state, "ctext", f'IF(D{r}="","",IF(E{r}<>"","{st[0]}",IF(TODAY()>D{r},"{st[1]}",IF(D{r}-TODAY()<=14,"{st[2]}","{st[3]}"))))')
        s.put(f"G{r}", None, "text")
        if d and i < 6:
            out.append([d[0], d[1], by.strftime("%d/%m/%Y"), state])
    for a, c in ((0, GREEN), (1, RED), (2, AMBER)):
        s.colour(f"F{FIRST}:F{last}", f'$F{FIRST}="{st[a]}"', c)
    rs = tr(["Valable", "Bientôt à refaire", "Expiré"], ["Valid", "Renew soon", "Expired"], ["Berlaku", "Segera perpanjang", "Kedaluwarsa"], ["ใช้ได้", "ใกล้หมดอายุ", "หมดอายุ"])[l]
    n = Sheet(n_r, tr("Documents à renouveler", "Documents to renew", "Dokumen yang harus diperpanjang", "เอกสารที่ต้องต่ออายุ")[l], WHITE[l], [46, 16, 16, 16, 22, 30])
    n.head(tr(["Document", "Délivré le", "Valable (mois)", "Expire le", "Statut", "Où est l'original"], ["Document", "Issued on", "Valid for (months)", "Expires on", "Status", "Where the original is"], ["Dokumen", "Terbit tanggal", "Berlaku (bulan)", "Habis tanggal", "Status", "Lokasi dokumen asli"], ["เอกสาร", "ออกวันที่", "อายุ (เดือน)", "หมดอายุ", "สถานะ", "ต้นฉบับอยู่ที่"])[l])
    ex = tr(("Permis d'exploitation", 120), ("Food safety supervisor certificate", 60), ("Polis asuransi", 12), ("กรมธรรม์ประกันภัย", 12))[l]
    for i in range(30):
        r, d = FIRST + i, (ex[0], D(2026, 12, 14), ex[1]) if i == 0 else (None,) * 3
        for c, v, sty in zip("ABC", d, ("text", "date", "num")):
            n.put(f"{c}{r}", v, sty)
        exp = D(2026 + ex[1] // 12, 12, 14) if i == 0 else ""
        n.put(f"D{r}", exp, "cdate", f'IF(OR(B{r}="",C{r}=""),"",EDATE(B{r},C{r}))')
        n.put(f"E{r}", rs[0] if i == 0 else "", "ctext", f'IF(D{r}="","",IF(TODAY()>D{r},"{rs[2]}",IF(D{r}-TODAY()<=60,"{rs[1]}","{rs[0]}")))')
        n.put(f"F{r}", None, "text")
    for a, c in ((0, GREEN), (1, AMBER), (2, RED)):
        n.colour(f"E{FIRST}:E{FIRST + 29}", f'$E{FIRST}="{rs[a]}"', c)
    lines = tr(["Tapez la date d'ouverture en B3. Si elle change, toutes les dates limites changent avec elle.", "Les jours de la colonne C sont une marge pour s'organiser, sauf la déclaration de licence : la loi demande au moins 15 jours. Adaptez-les après avoir appelé votre mairie.", "Effacez les lignes qui ne vous concernent pas, par exemple la licence si vous ne servez pas d'alcool.", "Quand une démarche est faite, tapez la date et le numéro de dossier.", "Dans Renouvellements, notez chaque document qui expire. Il passe en orange deux mois avant.", "Cette liste aide à ne rien oublier. Elle ne remplace pas la réponse de votre mairie ou d'un conseil."],
               ["Type the opening date in B3. If it moves, every deadline moves with it.", "The days in column C are a planning margin, not legal deadlines. Change them after you have called your council: each one works at its own pace.", "Delete the lines that do not apply, for example the liquor licence if you will not serve alcohol.", "When a step is finished, type the date and the reference number.", "On Renewals, list every document that expires. It turns orange two months before.", "This list helps you forget nothing. It does not replace an answer from your council or an adviser."],
               ["Ketik tanggal buka di B3. Kalau berubah, semua batas waktu ikut berubah.", "Jumlah hari di kolom C adalah cadangan waktu untuk perencanaan, bukan batas hukum. Ubah setelah Anda bertanya ke dinas setempat.", "Hapus baris yang tidak berlaku, misalnya royalti musik kalau tidak memutar lagu.", "Setelah selesai, isi tanggal dan nomor dokumennya.", "Di Perpanjangan, catat setiap dokumen yang punya masa berlaku. Warnanya oranye dua bulan sebelum habis.", "Daftar ini membantu supaya tidak ada yang terlewat. Jawaban resmi tetap dari OSS dan dinas setempat."],
               ["พิมพ์วันเปิดร้านใน B3 ถ้าเลื่อนวัน กำหนดเวลาทั้งหมดจะเลื่อนตาม", "จำนวนวันในคอลัมน์ C เป็นเวลาเผื่อสำหรับวางแผน ไม่ใช่กำหนดตามกฎหมาย ปรับได้หลังสอบถามเขตหรือเทศบาล", "ลบแถวที่ไม่เกี่ยวกับร้านคุณ เช่น ใบอนุญาตขายสุราถ้าไม่ขายแอลกอฮอล์", "เมื่อทำเสร็จ ใส่วันที่และเลขที่เอกสาร", "ในหน้าการต่ออายุ จดเอกสารทุกใบที่มีวันหมดอายุ จะเป็นสีส้มก่อนหมดสองเดือน", "รายการนี้ช่วยไม่ให้ลืม แต่คำตอบที่ถูกต้องต้องมาจากหน่วยงานในพื้นที่"])[l]
    file = f"{slug}.xlsx"
    save(file, [s, n, help_sheet(l, lines, slug)])
    preview(slug, file, [n_s, n_r, HELP[l]], n_s, [head[0], head[1], head[3], head[5]], out)


# ── 12. Menu: a list of dishes that lays itself out on one page ─────────────
MENU_SLUG = tr("modele-menu-restaurant-excel", "restaurant-menu-template", "template-menu-cafe", "restaurant-menu-template-th")


def menu(l):
    slug = MENU_SLUG[l]
    n_d, n_m = tr("Plats", "Dishes", "Daftar menu", "รายการอาหาร")[l], tr("Menu à imprimer", "Menu to print", "Menu siap cetak", "เมนูสำหรับพิมพ์")[l]
    yes = tr("oui", "yes", "ya", "ใช่")[l]
    X = tr([("Entrées", "Velouté de potimarron", "Châtaignes, crème légère", 8.5, "lait", 1), ("Entrées", "Œuf mollet", "Lentilles du Puy, moutarde", 9, "œuf, moutarde", 1), ("Plats", "Joue de bœuf", "Carottes, purée maison", 21, "lait, céleri", 1), ("Plats", "Dos de cabillaud", "Poireaux, beurre citronné", 23, "poisson, lait", 0), ("Plats", "Risotto aux champignons", "Parmesan, noisettes", 18, "lait, fruits à coque", 1), ("Desserts", "Tarte aux pommes", "Crème fraîche", 8, "gluten, lait, œuf", 1)],
           [("Breakfast", "Eggs on sourdough", "Two eggs, your way", 15, "gluten, egg", 1), ("Breakfast", "Avocado toast", "Feta, lemon, chilli", 19, "gluten, milk", 1), ("Lunch", "Chicken burger", "Slaw, chips", 24, "gluten, egg, milk", 1), ("Lunch", "Barramundi", "Greens, lemon butter", 32, "fish, milk", 0), ("Lunch", "Pumpkin salad", "Seeds, goat cheese", 21, "milk", 1), ("Drinks", "Flat white", "Oat milk +1", 5.5, "milk", 1)],
           [("Kopi", "Es kopi susu gula aren", "Espresso, susu, gula aren", 28000, "susu", 1), ("Kopi", "Americano", "Panas atau dingin", 25000, "", 1), ("Makanan", "Nasi goreng kampung", "Telur, kerupuk", 45000, "telur, udang", 1), ("Makanan", "Ayam betutu", "Nasi, sambal matah", 65000, "", 0), ("Makanan", "Mie goreng", "Sayur, telur", 42000, "gluten, telur", 1), ("Penutup", "Pisang goreng", "Madu, es krim", 30000, "gluten, susu", 1)],
           [("กาแฟ", "อเมริกาโน่", "ร้อนหรือเย็น", 65, "", 1), ("กาแฟ", "ลาเต้", "เลือกนมโอ๊ตได้", 75, "นม", 1), ("อาหารจานหลัก", "ผัดกะเพราไก่ไข่ดาว", "พร้อมข้าวสวย", 95, "ไข่ ถั่วเหลือง", 1), ("อาหารจานหลัก", "ปลากะพงทอดน้ำปลา", "สำหรับสองคน", 320, "ปลา", 0), ("อาหารจานหลัก", "ผัดไทยกุ้งสด", "กุ้ง ถั่วลิสง", 140, "กุ้ง ถั่วลิสง ไข่", 1), ("ของหวาน", "ข้าวเหนียวมะม่วง", "กะทิสด", 120, "", 1)])[l]
    N, M_ = 120, 48
    last = FIRST + N - 1
    s = Sheet(n_d, tr("Vos plats, dans l'ordre du menu", "Your dishes, in menu order", "Menu Anda, sesuai urutan", "รายการอาหารตามลำดับในเมนู")[l], tr("Gardez ensemble les plats d'une même rubrique. Tapez oui dans la colonne F pour montrer un plat.", "Keep the dishes of one section together. Type yes in column F to show a dish.", "Kelompokkan menu dari bagian yang sama. Ketik ya di kolom F untuk menampilkannya.", "วางรายการในหมวดเดียวกันไว้ติดกัน พิมพ์ ใช่ ในคอลัมน์ F เพื่อแสดงรายการ")[l], [24, 36, 48, 14, 34, 14, 12, 24])
    head = tr(["Rubrique", "Plat", "Description", "Prix", "Allergènes", "Au menu ?", "Ligne", "Rubrique en cours"], ["Section", "Dish", "Description", "Price", "Allergens", "On the menu?", "Line", "Current section"], ["Bagian", "Nama menu", "Keterangan", "Harga", "Alergen", "Tampilkan?", "Baris", "Bagian berjalan"], ["หมวด", "ชื่ออาหาร", "คำอธิบาย", "ราคา", "สารก่อภูมิแพ้", "แสดงในเมนู?", "บรรทัด", "หมวดปัจจุบัน"])[l]
    s.head(head)
    page, cur, top = {}, "", 0
    for i in range(N):
        r, d = FIRST + i, X[i] if i < len(X) else None
        for c, v, sty in zip("ABCDEF", (*d[:5], yes if d[5] else None) if d else (None,) * 6, ("text", "text", "text", "money", "text", "text")):
            s.put(f"{c}{r}", v or None, sty)
        line = ""
        if d and d[5]:
            if d[0] != cur:
                cur = d[0]
                page[top + 1] = (cur, "", "", "")
                top += 1
            top += 1
            line = top
            page[top] = (d[1], d[2], d[3], d[4])
        prev = f'""' if i == 0 else f"H{r - 1}"
        s.put(f"G{r}", line, "cnum", f'IF(AND(B{r}<>"",F{r}="{yes}"),{"0" if i == 0 else f"MAX(G${FIRST}:G{r - 1})"}+IF(A{r}={prev},1,2),"")')
        s.put(f"H{r}", cur if d else cur, "ctext", f'IF(G{r}="",{prev},A{r}&"")')
    s.options(f"F{FIRST}:F{last}", [yes])
    s.colour(f"A{FIRST}:F{last}", f'AND($B{FIRST}<>"",$F{FIRST}="")', AMBER)
    m = Sheet(n_m, tr("Nom du restaurant", "Name of your restaurant", "Nama kafe Anda", "ชื่อร้านของคุณ")[l], tr("Votre phrase d'accueil, ou l'adresse", "Your tagline, or the address", "Slogan atau alamat Anda", "สโลแกนหรือที่อยู่ร้าน")[l], [38, 50, 14, 32], freeze=False)
    m.portrait = True
    G, H = f"'{n_d}'!$G${FIRST}:$G${last}", f"'{n_d}'!$H${FIRST}:$H${last}"
    for k in range(1, M_ + 1):
        r = 3 + k
        v = page.get(k, ("", "", "", ""))
        col = lambda c: f"INDEX('{n_d}'!${c}${FIRST}:${c}${last},MATCH({k},{G},0))"
        m.put(f"A{r}", v[0], "plain", f'IFERROR({col("B")},IFERROR(INDEX({H},MATCH({k + 1},{G},0)),""))')
        m.put(f"B{r}", v[1], "help", f'IFERROR({col("C")}&"","")')
        m.put(f"C{r}", v[2], "pmoney" + ("0" if l in ("id", "th") else ""), f'IFERROR(IF({col("D")}="","",{col("D")}),"")')
        m.put(f"D{r}", v[3], "help", f'IFERROR({col("E")}&"","")')
    m.colour(f"A4:D{3 + M_}", f'AND($A4<>"",ISNA(MATCH(ROW()-3,{G},0)))', 3)
    m.put(f"A{M_ + 5}", tr("Prix en euros, taxes et service compris. Dites-nous si vous avez une allergie.", "Prices include GST. Please tell us about any allergy before you order.", "Harga dalam rupiah, sudah termasuk pajak dan layanan. Beri tahu kami kalau ada alergi.", "ราคารวมภาษีและค่าบริการแล้ว หากแพ้อาหารโปรดแจ้งพนักงาน")[l], "help")
    lines = tr(["Dans Plats, tapez la rubrique, le nom, la description, le prix et les allergènes. Gardez ensemble les plats d'une même rubrique.", "Tapez oui pour montrer un plat. Effacez oui quand il est en rupture : la page se resserre toute seule.", "Dans Menu à imprimer, tapez le nom du restaurant en A1 et votre phrase en A2.", "Imprimez, ou enregistrez en PDF. La page tient sur une feuille A4, avec 48 lignes, titres compris.", "Relisez la phrase du bas : elle doit dire vrai pour vos prix.", "Ne laissez pas deux rubriques porter le même nom à deux endroits : la seconde serait répétée."],
               ["On Dishes, type the section, name, description, price and allergens. Keep the dishes of one section together.", "Type yes to show a dish. Clear it when you run out: the page closes the gap by itself.", "On Menu to print, type your restaurant's name in A1 and a tagline in A2.", "Print it, or save it as PDF. The page fits one A4 sheet, with 48 lines including the headings.", "Read the line at the bottom: it must be true for your prices. Mention any weekend or card surcharge.", "To show 'market price', leave the price empty and write it in the description."],
               ["Di Daftar menu, isi bagian, nama, keterangan, harga, dan alergen. Kelompokkan menu dari bagian yang sama.", "Ketik ya untuk menampilkan menu. Hapus kalau stoknya habis: halamannya merapat sendiri.", "Di Menu siap cetak, isi nama kafe di A1 dan slogan di A2.", "Cetak atau simpan sebagai PDF. Muat satu lembar A4 dengan 48 baris termasuk judul bagian.", "Baca kalimat di bagian bawah: harus sesuai, sudah atau belum termasuk pajak dan layanan."],
               ["ในหน้ารายการอาหาร ใส่หมวด ชื่อ คำอธิบาย ราคา และสารก่อภูมิแพ้ วางรายการหมวดเดียวกันไว้ติดกัน", "พิมพ์ ใช่ เพื่อแสดงรายการ ลบออกเมื่อของหมด หน้าเมนูจะขยับชิดกันเอง", "ในหน้าเมนูสำหรับพิมพ์ ใส่ชื่อร้านใน A1 และสโลแกนใน A2", "พิมพ์หรือบันทึกเป็น PDF พอดีกระดาษ A4 หนึ่งแผ่น มี 48 บรรทัดรวมชื่อหมวด", "อ่านข้อความด้านล่างให้ตรงกับร้านคุณ ว่าราคารวมภาษีและค่าบริการหรือยัง"])[l]
    file = f"{slug}.xlsx"
    save(file, [s, m, help_sheet(l, lines, slug)])
    preview(slug, file, [n_d, n_m, HELP[l]], n_d, [head[i] for i in (0, 1, 2, 3, 4, 5)], [[d[0], d[1], d[2], money(d[3], l), d[4], yes if d[5] else ""] for d in X])


# ── 13. Price labels ────────────────────────────────────────────────────────
LABEL_SLUG = tr("etiquettes-prix-a-imprimer", "printable-price-labels", "label-harga-siap-cetak", "printable-price-labels-th")


def labels(l):
    slug = LABEL_SLUG[l]
    n_p, n_l = tr("Produits", "Products", "Produk", "สินค้า")[l], tr("Étiquettes", "Labels", "Label", "ป้ายราคา")[l]
    X = tr([("Baguette tradition", 1.3, "la pièce", 250, "gluten"), ("Croissant au beurre", 1.35, "la pièce", 60, "gluten, lait, œuf"), ("Pain de campagne", 4.2, "la pièce", 500, "gluten"), ("Tarte au citron", 4.5, "la part", 120, "gluten, lait, œuf"), ("Cookie chocolat noisette", 2.8, "la pièce", 90, "gluten, lait, noisette")],
           [("Sourdough loaf", 9.5, "each", 750, "gluten"), ("Butter croissant", 6, "each", 70, "gluten, milk, egg"), ("Lemon tart", 8.5, "slice", 130, "gluten, milk, egg"), ("Sausage roll", 7.5, "each", 180, "gluten, egg"), ("Choc hazelnut cookie", 5, "each", 90, "gluten, milk, hazelnut")],
           [("Roti sobek cokelat", 28000, "per buah", 300, "gluten, susu, telur"), ("Croissant butter", 25000, "per buah", 65, "gluten, susu"), ("Bolu pandan", 45000, "per loyang", 400, "gluten, telur"), ("Donat gula", 10000, "per buah", 55, "gluten, susu, telur"), ("Cookies cokelat", 18000, "per buah", 80, "gluten, susu")],
           [("ขนมปังซาวโดว์", 180, "ต่อก้อน", 500, "กลูเตน"), ("ครัวซองต์เนย", 85, "ต่อชิ้น", 65, "กลูเตน นม ไข่"), ("เค้กกล้วยหอม", 60, "ต่อชิ้น", 110, "กลูเตน ไข่"), ("บราวนี่", 75, "ต่อชิ้น", 80, "กลูเตน นม ไข่"), ("คุกกี้ช็อกโกแลต", 55, "ต่อชิ้น", 70, "กลูเตน นม")])[l]
    N, per = 200, 24
    last = FIRST + N - 1
    s = Sheet(n_p, tr("Vos produits et leurs prix", "Your products and prices", "Produk dan harganya", "สินค้าและราคา")[l], tr("B3 : numéro du premier produit à imprimer (1, puis 25, puis 49…). Une page contient 24 étiquettes.", "B3: number of the first product to print (1, then 25, then 49…). One page holds 24 labels.", "B3: nomor produk pertama yang dicetak (1, lalu 25, lalu 49…). Satu halaman berisi 24 label.", "B3: ลำดับสินค้าแรกที่จะพิมพ์ (1 แล้ว 25 แล้ว 49…) หนึ่งหน้ามี 24 ป้าย")[l], [38, 14, 16, 14, 18, 40])
    s.put("A3", tr("Commencer au produit n°", "Start at product number", "Mulai dari produk nomor", "เริ่มจากสินค้าลำดับที่")[l], "ctext")
    s.put("B3", 1, "num")
    kg = tr("Prix au kilo", "Price per kg", "Harga per kg", "ราคาต่อกก.")[l]
    head = tr(["Produit", "Prix", "Vendu", "Poids (g)", kg, "Allergènes ou note"], ["Product", "Price", "Sold", "Weight (g)", kg, "Allergens or note"], ["Produk", "Harga", "Satuan", "Berat (g)", kg, "Alergen atau catatan"], ["สินค้า", "ราคา", "หน่วยขาย", "น้ำหนัก (กรัม)", kg, "สารก่อภูมิแพ้หรือหมายเหตุ"])[l]
    s.head(head)
    perkg = lambda d: round(d[1] / d[3] * 1000, 2)
    for i in range(N):
        r, d = FIRST + i, X[i] if i < len(X) else None
        for c, v, sty in zip("ABCDF", d or (None,) * 5, ("text", "money", "text", "num", "text")):
            s.put(f"{c}{r}", v, sty)
        s.put(f"E{r}", perkg(d) if d else "", "cmoney", f'IF(OR(B{r}="",SUM(D{r})=0),"",ROUND(B{r}/D{r}*1000,2))')
    p = Sheet(n_l, "", "", [18, 14, 18, 14, 18, 14], freeze=False)
    p.portrait, p.rows, p.heights = True, {}, {}
    for k in range(per):
        c1, c2, r = L(k % 3 * 2), L(k % 3 * 2 + 1), 1 + k // 3 * 4
        d = X[k] if k < len(X) else None
        get = lambda c: f"INDEX('{n_p}'!${c}${FIRST}:${c}${last},'{n_p}'!$B$3+{k})"
        has = f'IFERROR({get("A")}&"","")=""'
        p.put(f"{c1}{r}", d[0] if d else "", "lname", f'IFERROR({get("A")}&"","")')
        p.put(f"{c2}{r}", None, "lnone")
        p.put(f"{c1}{r + 1}", d[1] if d else "", "lprice" + ("0" if l in ("id", "th") else ""), f'IF({has},"",IF({get("B")}="","",{get("B")}))')
        p.put(f"{c2}{r + 1}", d[2] if d else "", "lnote", f'IF({has},"",{get("C")}&"")')
        p.put(f"{c1}{r + 2}", perkg(d) if d else "", "lkg" + ("0" if l in ("id", "th") else ""), f'IF({has},"",{get("E")})')
        p.put(f"{c2}{r + 2}", tr("/ kg", "/ kg", "/ kg", "/ กก.")[l] if d else "", "lnote", f'IF({c1}{r + 2}="","","{tr("/ kg", "/ kg", "/ kg", "/ กก.")[l]}")')
        p.put(f"{c1}{r + 3}", d[4] if d else "", "lfoot", f'IF({has},"",{get("F")}&"")')
        p.put(f"{c2}{r + 3}", None, "lfend")
        p.heights.update({r: 24, r + 1: 32, r + 2: 16, r + 3: 20})
    lines = tr(["Dans Produits, tapez le nom, le prix, l'unité (la pièce, la part) et le poids en grammes.", "Le prix au kilo se calcule dès que le poids est rempli. Laissez le poids vide si vous n'en avez pas besoin.", "Dans Étiquettes, imprimez la page sur du papier épais (200 g ou plus), puis coupez sur les lignes.", "Plus de 24 produits ? Tapez 25 dans B3 de la feuille Produits, puis imprimez de nouveau.", "Quand un prix change, corrigez-le dans Produits et réimprimez la page : aucune étiquette n'est retapée."],
               ["On Products, type the name, the price, the unit (each, slice) and the weight in grams.", "The price per kilo is worked out as soon as there is a weight. Leave the weight empty if you do not need it.", "On Labels, print the page on thick paper (200 gsm or more), then cut along the lines.", "More than 24 products? Type 25 in B3 on Products, then print again.", "When a price changes, correct it on Products and print again: no label is typed twice."],
               ["Di Produk, isi nama, harga, satuan (per buah, per loyang), dan berat dalam gram.", "Harga per kg dihitung begitu beratnya diisi. Kosongkan beratnya kalau tidak perlu.", "Di Label, cetak di kertas tebal (200 gram atau lebih), lalu potong mengikuti garis.", "Lebih dari 24 produk? Ketik 25 di B3 sheet Produk, lalu cetak lagi.", "Kalau harga berubah, ubah di Produk dan cetak ulang: tidak ada label yang diketik dua kali."],
               ["ในหน้าสินค้า ใส่ชื่อ ราคา หน่วยขาย และน้ำหนักเป็นกรัม", "ราคาต่อกิโลกรัมคำนวณให้เมื่อใส่น้ำหนัก ถ้าไม่ต้องการให้เว้นว่าง", "ในหน้าป้ายราคา พิมพ์ลงกระดาษหนา (200 แกรมขึ้นไป) แล้วตัดตามเส้น", "มีเกิน 24 รายการ ให้พิมพ์ 25 ใน B3 ของหน้าสินค้า แล้วพิมพ์อีกครั้ง", "เมื่อราคาเปลี่ยน แก้ในหน้าสินค้าแล้วพิมพ์ใหม่ ไม่ต้องพิมพ์ป้ายซ้ำทีละใบ"])[l]
    file = f"{slug}.xlsx"
    save(file, [s, p, help_sheet(l, lines, slug)])
    preview(slug, file, [n_p, n_l, HELP[l]], n_p, head, [[d[0], money(d[1], l), d[2], str(d[3]), money(perkg(d), l), d[4]] for d in X], f"{slug}.pdf")


# ── 14. Menu engineering ────────────────────────────────────────────────────
# The file behind the online calculator, which stops at 8 dishes. Same rule as
# landing/lib/menu-engineering.ts; the page has its own preview (the tool).
MENU_ENG_SLUG = tr("menu-engineering-restaurant", "menu-engineering-calculator", "menu-engineering-cafe", "menu-engineering-calculator-th")


def menu_engineering(l):
    slug, n = MENU_ENG_SLUG[l], 40
    tabs = tr(["Plats", "Desserts", "Boissons"], ["Mains", "Desserts", "Drinks"], ["Minuman", "Makanan", "Camilan"], ["อาหารจานหลัก", "ของหวาน", "เครื่องดื่ม"])[l]
    ex = tr([("Burger maison", 15.5, 5.2, 310), ("Entrecôte frites", 24, 11.2, 180), ("Pâtes fraîches", 13, 2.9, 250), ("Salade César", 13.5, 3.9, 90), ("Poisson du jour", 21, 8.2, 70)],
            [("Smashed avocado", 19, 5.2, 310), ("Eggs benedict", 22, 7.4, 240), ("Chicken burger", 21, 8.1, 180), ("Grain salad", 18, 4.6, 70), ("Fish of the day", 29, 14.5, 60)],
            [("Es kopi susu", 22000, 7500, 620), ("Cappuccino", 28000, 8500, 240), ("Americano", 20000, 4500, 210), ("Matcha latte", 32000, 13000, 90), ("Cokelat dingin", 28000, 12500, 60)],
            [("ผัดกะเพราไก่", 80, 28, 520), ("ผัดไทยกุ้งสด", 120, 48, 260), ("ต้มยำกุ้ง", 160, 70, 110), ("ข้าวผัดหมู", 75, 25, 90), ("แกงเขียวหวาน", 110, 42, 80)])[l]
    star, horse, puzzle, weak = tr(("Étoile", "Vache à lait", "Énigme", "Poids mort"), ("Star", "Workhorse", "Puzzle", "Weak dish"), ("Bintang", "Kuda beban", "Teka-teki", "Lemah"), ("ดาวเด่น", "ม้างาน", "ปริศนา", "เมนูอ่อน"))[l]
    heads = tr(["Plat", "Prix hors taxe", "Coût des ingrédients", "Nombre vendu", "Marge par plat", "Part des ventes", "Marge totale", "Groupe"],
               ["Dish", "Price excl. tax", "Ingredient cost", "Number sold", "Margin per dish", "Share of sales", "Total margin", "Group"],
               ["Menu", "Harga sebelum pajak", "HPP bahan", "Jumlah terjual", "Margin per menu", "Porsi penjualan", "Total margin", "Kelompok"],
               ["เมนู", "ราคาก่อนภาษี", "ต้นทุนวัตถุดิบ", "จำนวนที่ขายได้", "กำไรต่อจาน", "สัดส่วนยอดขาย", "กำไรรวม", "กลุ่ม"])[l]
    side = tr(["Règle de popularité", "Plats comptés", "Se vend bien à partir de", "Marge moyenne"], ["Popularity rule", "Dishes counted", "Popular from", "Average margin"],
              ["Aturan laris", "Menu dihitung", "Laris mulai", "Margin rata-rata"], ["เกณฑ์ขายดี", "จำนวนเมนูที่นับ", "ขายดีตั้งแต่", "กำไรเฉลี่ย"])[l]
    title = tr("Menu engineering", "Menu engineering", "Menu engineering", "Menu Engineering")[l]
    hint = tr("Une famille de plats par feuille, sur un mois. Renommez les feuilles si besoin.", "One category per sheet, for one month. Rename the sheets if you like.", "Satu kategori per sheet, untuk satu bulan. Nama sheet boleh diganti.", "หนึ่งหมวดต่อหนึ่งชีต ใช้ยอดขายหนึ่งเดือน เปลี่ยนชื่อชีตได้")[l]
    a, b = FIRST, FIRST + n - 1
    sheets = []
    for t, tab in enumerate(tabs):
        data = ex if t == 0 else []
        s = Sheet(tab, f"{title} · {tab}", hint, [30, 13, 13, 13, 13, 13, 15, 16, 3, 26, 13])
        s.head(heads)
        sold = sum(x[3] for x in data)
        avg = sum((x[1] - x[2]) * x[3] for x in data) / sold if sold else 0
        cut = 0.7 / len(data) if data else 0
        for i in range(n):
            r = a + i
            d = data[i] if i < len(data) else (None,) * 4
            for c, v, st in zip("ABCD", d, ("text", "money", "money", "num")):
                s.put(f"{c}{r}", v, st)
            m = d[1] - d[2] if d[0] else ""
            sh = d[3] / sold if d[0] else ""
            grp = "" if not d[0] else (star if m >= avg else horse) if sh >= cut else (puzzle if m >= avg else weak)
            ok = f"OR(B{r}=\"\",C{r}=\"\")"
            s.put(f"E{r}", m, "cmoney", f'IF({ok},"",B{r}-C{r})')
            s.put(f"F{r}", sh, "cpct", f'IF(OR(E{r}="",SUM($D${a}:$D${b})=0),"",D{r}/SUM($D${a}:$D${b}))')
            s.put(f"G{r}", m * d[3] if d[0] else "", "cmoney", f'IF(E{r}="","",E{r}*D{r})')
            s.put(f"H{r}", grp, "ctext", f'IF(F{r}="","",IF(F{r}>=$K$6,IF(E{r}>=$K$7,"{star}","{horse}"),IF(E{r}>=$K$7,"{puzzle}","{weak}")))')
        for i, name in enumerate(side):
            s.put(f"J{4 + i}", name, "ctext")
        s.put("K4", 0.7, "pct")
        s.put("K5", len(data), "cnum", f"COUNT(E{a}:E{b})")
        s.put("K6", cut, "cpct", "IF(K5=0,0,K4/K5)")
        s.put("K7", avg, "cmoney", f"IF(SUM(D{a}:D{b})=0,0,SUM(G{a}:G{b})/SUM(D{a}:D{b}))")
        s.colour(f"H{a}:H{b}", f'H{a}="{star}"', GREEN)
        s.colour(f"H{a}:H{b}", f'H{a}="{weak}"', RED)
        sheets.append(s)
    lines = tr(["Une feuille par famille : comparez les plats entre eux, et les boissons entre elles.", "Tapez le prix hors taxe, le coût des ingrédients et le nombre vendu sur un mois normal.", "Un plat se vend bien s'il atteint 70 % d'une part égale des ventes. Vous pouvez changer ce seuil en K4.", "Étoile : ne touchez à rien. Vache à lait : prix ou coût à revoir. Énigme : à mettre en avant. Poids mort : à retirer, sauf bonne raison.", "Changez une seule chose, puis refaites le tableau un mois plus tard."],
               ["One sheet per category: compare mains with mains and drinks with drinks.", "Type the price excluding tax, the ingredient cost and the number sold in a normal month.", "A dish is popular when it reaches 70% of an equal share of sales. You can change that rule in K4.", "Star: leave it alone. Workhorse: review the price or the cost. Puzzle: promote it. Weak dish: take it off unless there is a good reason.", "Change one thing, then fill in the sheet again a month later."],
               ["Satu sheet per kategori: bandingkan minuman dengan minuman, makanan dengan makanan.", "Isi harga sebelum pajak, HPP bahan, dan jumlah terjual di bulan biasa.", "Menu disebut laris kalau mencapai 70% dari bagian rata penjualan. Aturan ini bisa diubah di K4.", "Bintang: biarkan. Kuda beban: tinjau harga atau HPP. Teka-teki: promosikan. Lemah: hapus kecuali ada alasan kuat.", "Ubah satu hal saja, lalu isi lagi bulan depan."],
               ["หนึ่งชีตต่อหนึ่งหมวด เทียบอาหารกับอาหาร เครื่องดื่มกับเครื่องดื่ม", "กรอกราคาก่อนภาษี ต้นทุนวัตถุดิบ และจำนวนที่ขายได้ในเดือนปกติ", "เมนูขายดีคือทำได้อย่างน้อย 70% ของส่วนแบ่งที่เท่ากัน เปลี่ยนเกณฑ์ได้ที่ K4", "ดาวเด่น: ไม่ต้องเปลี่ยน ม้างาน: ดูราคาหรือต้นทุน ปริศนา: ช่วยโปรโมต เมนูอ่อน: เอาออกถ้าไม่มีเหตุผลดี", "เปลี่ยนทีละอย่าง แล้วกรอกใหม่เดือนถัดไป"])[l]
    save(f"{slug}.xlsx", sheets + [help_sheet(l, lines, slug)])


def page_html(l, title, sub, body, slug):
    foot = f"{MADE[l]} epidom.fr{PREFIX[l]}/{slug}"
    return f"""<!doctype html><html lang="{l}"><meta charset="utf-8"><title>{html.escape(title)}</title><style>
@page{{size:A4 landscape;margin:9mm}}*{{box-sizing:border-box}}body{{font:9pt/1.25 "Helvetica Neue",Arial,"Thonburi",sans-serif;color:#111;margin:0}}
h1{{font-size:15pt;margin:0 0 1mm}}p{{margin:0 0 2mm;color:#444}}.f{{display:flex;gap:8mm;margin:0 0 2mm}}.f span{{flex:1;border-bottom:.3mm solid #777;padding-bottom:1mm}}
table{{border-collapse:collapse;width:100%;table-layout:fixed}}th,td{{border:.25mm solid #888;padding:.5mm 1mm;line-height:1.1;text-align:left;vertical-align:middle;overflow-wrap:anywhere}}th{{background:#0b1f3a;color:#fff;font-weight:600;-webkit-print-color-adjust:exact}}
small{{display:block;margin-top:2mm;color:#555;font-size:7.5pt}}</style><h1>{html.escape(title)}</h1><p>{html.escape(sub)}</p>{body}<small>{html.escape(foot)}</small></html>"""


def forms(folder):
    os.makedirs(folder, exist_ok=True)
    esc = html.escape
    for l in LANGS:
        f1, f2, f3 = tr(("Établissement", "Mois", "Responsable"), ("Business", "Month", "Checked by"), ("Nama usaha", "Bulan", "Penanggung jawab"), ("ชื่อร้าน", "เดือน", "ผู้ตรวจ"))[l]
        fields = f'<div class="f"><span>{f1}</span><span>{f2}</span><span>{f3}</span></div>'
        name, mx, sig, day = tr(("Appareil", "Max °C", "Initiales", "Jour"), ("Equipment", "Max °C", "Initials", "Day"), ("Alat", "Maks °C", "Paraf", "Tgl"), ("อุปกรณ์", "สูงสุด °C", "ลงชื่อ", "วันที่"))[l]
        cols = '<col style="width:12mm">' + "<col>" * 12 + '<col style="width:20mm">'
        rows = f'<tr><th>{day}</th>' + "".join(f'<th colspan="2" style="height:8mm">{name} {i}<br>{mx} ____</th>' for i in range(1, 7)) + f"<th>{sig}</th></tr>"
        rows += "<tr><td></td>" + "".join(f"<td>{h}</td>" for _ in range(6) for h in AMPM[l]) + "<td></td></tr>"
        rows += "".join(f'<tr style="height:4.2mm;font-size:8pt"><td>{d}</td>' + "<td></td>" * 13 + "</tr>" for d in range(1, 32))
        title = tr("Relevé de température des frigos et congélateurs", "Fridge and freezer temperature log", "Catatan suhu kulkas dan freezer", "บันทึกอุณหภูมิตู้เย็นและตู้แช่แข็ง")[l]
        sub = tr("Notez la température matin et soir. Au-dessus du maximum : cherchez la cause, agissez et notez-le au dos.", "Write the temperature morning and evening. Above the maximum: find the cause, act, and note it on the back.", "Tulis suhu pagi dan sore. Jika di atas batas: cari penyebabnya, tangani, dan catat di balik kertas.", "จดอุณหภูมิเช้าและเย็น ถ้าเกินกำหนดให้หาสาเหตุ แก้ไข และจดไว้ด้านหลัง")[l]
        open(os.path.join(folder, f"{TEMP_SLUG[l]}.html"), "w").write(page_html(l, title, sub, fields + f"<table><colgroup>{cols}</colgroup>{rows}</table>", TEMP_SLUG[l]))
        week = tr("Semaine du", "Week of", "Minggu tanggal", "สัปดาห์ของวันที่")[l]
        fields = fields.replace(f"<span>{f2}</span>", f"<span>{week}</span>")
        h = tr(["Zone ou matériel", "Fréquence", "Méthode"], ["Area or equipment", "How often", "Method"], ["Area atau alat", "Frekuensi", "Cara"], ["พื้นที่หรืออุปกรณ์", "ความถี่", "วิธีทำ"])[l] + DAYS[l]
        cols = '<col style="width:55mm"><col style="width:36mm"><col style="width:68mm">' + "<col>" * 7
        rows = "<tr>" + "".join(f"<th>{esc(x)}</th>" for x in h) + "</tr>"
        rows += "".join(f'<tr style="height:6.2mm"><td>{esc(t[0])}</td><td>{esc(FREQ[l][t[1]])}</td><td>{esc(t[2])}</td>' + "<td></td>" * 7 + "</tr>" for t in TASKS[l])
        rows += ('<tr style="height:6.2mm">' + "<td></td>" * 10 + "</tr>") * 3
        title = tr("Plan de nettoyage et de désinfection de la cuisine", "Kitchen cleaning schedule", "Jadwal kebersihan dapur", "แผนทำความสะอาดครัว")[l]
        sub = tr("Mettez vos initiales dans la case du jour quand la tâche est faite.", "Write your initials in the day's cell when the task is done.", "Tulis paraf di kolom hari saat tugas selesai.", "ลงชื่อย่อในช่องของวันเมื่อทำงานเสร็จ")[l]
        open(os.path.join(folder, f"{CLEAN_SLUG[l]}.html"), "w").write(page_html(l, title, sub, fields + f"<table><colgroup>{cols}</colgroup>{rows}</table>", CLEAN_SLUG[l]))
        # allergen chart: the names across, blank dishes down
        al = ALLERGENS[l]
        dish = tr("Plat", "Dish", "Menu", "เมนู")[l]
        date = tr("Mis à jour le", "Updated on", "Diperbarui tanggal", "ปรับปรุงเมื่อ")[l]
        cols = '<col style="width:58mm">' + "<col>" * len(al)
        rows = f"<tr><th>{dish}</th>" + "".join(f'<th style="height:15mm;font-size:6.4pt;padding:.4mm">{esc(a)}</th>' for a in al) + "</tr>"
        rows += ('<tr style="height:6.4mm">' + "<td></td>" * (len(al) + 1) + "</tr>") * 22
        title = tr("Tableau des allergènes", "Allergen chart", "Tabel alergen", "ตารางสารก่อภูมิแพ้")[l]
        sub = tr("X : contient. T : traces possibles. Lisez l'étiquette de chaque ingrédient avant de remplir.", "X: contains. T: may contain. Read the label of every ingredient before filling this in.", "X: mengandung. T: mungkin mengandung. Baca label setiap bahan sebelum mengisi.", "X: มี T: อาจมี อ่านฉลากวัตถุดิบทุกอย่างก่อนกรอก")[l]
        head = f'<div class="f"><span>{f1}</span><span>{date}</span><span>{f3}</span></div>'
        open(os.path.join(folder, f"{ALLERGEN_SLUG[l]}.html"), "w").write(page_html(l, title, sub, head + f"<table><colgroup>{cols}</colgroup>{rows}</table>", ALLERGEN_SLUG[l]))
        # opening and closing, side by side
        half = lambda name, tasks: ('<table><colgroup><col style="width:72mm">' + "<col>" * 7 + f"</colgroup><tr><th>{name}</th>" + "".join(f'<th style="padding:.5mm;font-size:7.5pt">{x}</th>' for x in DAYS[l]) + "</tr>"
                                    + "".join(f'<tr style="height:7.8mm;font-size:8pt"><td>{esc(t)}</td>' + "<td></td>" * 7 + "</tr>" for t in tasks) + ('<tr style="height:7.8mm">' + "<td></td>" * 8 + "</tr>") * 3 + "</table>")
        title = tr("Check-list d'ouverture et de fermeture", "Opening and closing checklist", "Checklist buka dan tutup", "เช็กลิสต์เปิดและปิดร้าน")[l]
        sub = tr("Mettez vos initiales dans la case du jour quand la tâche est faite.", "Write your initials in the day's cell when the task is done.", "Tulis paraf di kolom hari saat tugas selesai.", "ลงชื่อย่อในช่องของวันเมื่อทำงานเสร็จ")[l]
        two = f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm">{half(tr("Ouverture", "Opening", "Buka", "เปิดร้าน")[l], OPEN_TASKS[l])}{half(tr("Fermeture", "Closing", "Tutup", "ปิดร้าน")[l], CLOSE_TASKS[l])}</div>'
        open(os.path.join(folder, f"{CHECK_SLUG[l]}.html"), "w").write(page_html(l, title, sub, fields + two, CHECK_SLUG[l]))
        # price labels to write by hand: 4 across, 6 down
        words = tr(["Produit", "Prix", "Prix au kilo", "Allergènes"], ["Product", "Price", "Price per kg", "Allergens"], ["Produk", "Harga", "Harga per kg", "Alergen"], ["สินค้า", "ราคา", "ราคาต่อกก.", "สารก่อภูมิแพ้"])[l]
        one = '<td style="height:25mm;vertical-align:top;padding:2mm;font-size:7pt;color:#666">' + "".join(f'<div style="height:5.2mm;border-bottom:.2mm dotted #999">{esc(w)}</div>' for w in words) + "</td>"
        title = tr("Étiquettes de prix à remplir", "Price labels to fill in", "Label harga untuk diisi", "ป้ายราคาสำหรับกรอก")[l]
        sub = tr("Imprimez sur du papier épais, écrivez, puis coupez sur les lignes.", "Print on thick paper, write, then cut along the lines.", "Cetak di kertas tebal, tulis, lalu potong mengikuti garis.", "พิมพ์ลงกระดาษหนา เขียน แล้วตัดตามเส้น")[l]
        open(os.path.join(folder, f"{LABEL_SLUG[l]}.html"), "w").write(page_html(l, title, sub, "<table><colgroup>" + "<col>" * 4 + "</colgroup>" + ("<tr>" + one * 4 + "</tr>") * 6 + "</table>", LABEL_SLUG[l]))


D = dt.date

if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--html":
        forms(sys.argv[2])
        sys.exit()
    os.makedirs(OUT, exist_ok=True)
    for lang in LANGS:
        for build in (costing, temperatures, cleaning, stock, opening, allergens, roster, checklist, pnl, drinks, rules, menu, labels, menu_engineering):
            build(lang)
    with open(PREVIEW, "w") as fh:
        json.dump(previews, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
