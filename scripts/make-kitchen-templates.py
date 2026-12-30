#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Builds the free kitchen templates of the search landing pages: five Excel
workbooks (recipe costing, fridge temperatures, cleaning plan, stock count,
opening budget) and two printable forms, one file per language, plus the previews the pages show.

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
}
SID = {k: i for i, k in enumerate(XFS)}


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
        f'<borders count="2"><border/><border>{side("left")}{side("right")}{side("top")}{side("bottom")}<diagonal/></border></borders>'
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        f'<cellXfs count="{len(XFS)}">{xfs}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
        f'<dxfs count="3">{dxf("FFA11212", "FFFBD5D5")}{dxf("FF8A4B00", "FFFFE8C2")}{dxf("FF1B6B36", "FFD5F2DE")}</dxfs></styleSheet>')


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
        self.name, self.widths, self.freeze = name, widths, freeze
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
                '<pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/></worksheet>')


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
    f = Sheet(n_f, tr("Vos douze premiers mois", "Your first twelve months", "Dua belas bulan pertama", "สิบสองเดือนแรก")[l], tr("Changez les cases blanches. Commencez bas : un premier mois plein est rare.", "Change the white cells. Start low: a full first month is rare.", "Ubah sel putih. Mulai dari angka kecil: bulan pertama jarang langsung ramai.", "แก้ช่องสีขาว เริ่มจากตัวเลขต่ำ เดือนแรกมักยังไม่เต็ม")[l], [34] + [13] * 12 + [15])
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


# ── printable forms (HTML, printed to PDF) ──────────────────────────────────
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


D = dt.date

if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--html":
        forms(sys.argv[2])
        sys.exit()
    os.makedirs(OUT, exist_ok=True)
    for lang in LANGS:
        for build in (costing, temperatures, cleaning, stock, opening):
            build(lang)
    with open(PREVIEW, "w") as fh:
        json.dump(previews, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
