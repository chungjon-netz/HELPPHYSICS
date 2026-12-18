"""Build Margin Pencil, an original variable TTF; requires fontTools."""
from math import atan2, cos, pi, sin
from pathlib import Path
from tempfile import TemporaryDirectory

from fontTools import varLib
from fontTools.designspaceLib import AxisDescriptor, DesignSpaceDocument, SourceDescriptor
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen


ROOT = Path(__file__).resolve().parent
FAMILY = "Margin Pencil"
STROKES = {}
for line in (ROOT / "pencil-strokes.txt").read_text(encoding="utf8").splitlines():
    if not line or line.startswith("//"):
        continue
    ch, paths = line.split(maxsplit=1)
    STROKES[ch] = [[(int(p[i], 16), int(p[i+1], 16)) for i in range(0, len(p), 2)]
                   for p in paths.split()]

VARIANTS = {}
for chars, bases, height in [
        ("⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᴸᶜ", "0123456789+−Lc", 355),
        ("₀₁₂₃₄₅₆₇₈₉ₑₒₓₙᵢᵥᵧⱼ", "0123456789eoxnivyj", -160)]:
    for ch, base in zip(chars, bases, strict=True):
        VARIANTS[ch] = (base, .62, height)
VARIANTS["⃗"] = ("→", .53, 620)
VARIANTS["’"] = ("'", 1, 0)
VARIANTS["–"] = ("−", 1, 0)
VARIANTS["μ"] = ("μ", 1, 0)
VARIANTS["µ"] = ("μ", 1, 0)
CHARS = sorted(set(STROKES) | VARIANTS.keys() | {" "})
ALTS = "adeilmnorstuy"


def glyph_name(ch):
    return f"uni{ord(ch):04X}"


def ink(ch, weight, alt=False):
    pen = TTGlyphPen(None)
    if ch == " ":
        return pen.glyph(), (250, 0)
    base, scale, rise = VARIANTS.get(ch, (ch, 1, 0))
    seed = ord(base) + (23 if alt else 0)
    paths = STROKES[base]
    xmin = min(x for path in paths for x, y in path)
    xmax = max(x for path in paths for x, y in path)
    digit = base in "0123456789"
    advance = 500 if digit else 56*(xmax-xmin) + 124
    bearing = (advance-56*(xmax-xmin))/2 if digit else 50
    width = round(scale * advance)
    def coord(x, y):
        # Open up lowercase counters without moving the baseline or growing ascenders.
        height = (10-y)*70
        if base.islower() and 0 <= y <= 10:
            height += 36*min(y/4,(10-y)/6)
        drift = sin(seed)*2 if base.isalpha() else 0
        lean = (.023 + .007*sin(seed*.9))*height if base.isalpha() else 0
        return ((56*(x-xmin) + lean + bearing + sin(y+seed))*scale,
                (height + drift + sin(.8*x+seed))*scale + rise)
    for path in paths:
        ps = [coord(x,y) for x,y in path]
        # Round pen turns more generously in handwriting than in math operators.
        cut = .26 if base.isalnum() else .19
        for _ in range(2):
            out = [ps[0]]
            for a,b in zip(ps,ps[1:]):
                for t in (cut,1-cut):
                    out.append(tuple(x+t*(y-x) for x,y in zip(a,b)))
            ps = out+[ps[-1]]
        left, right, angles, radii = [], [], [], []
        for i,(x,y) in enumerate(ps):
            a,b = ps[max(0,i-1)],ps[min(i+1,len(ps)-1)]
            angle = atan2(b[1]-a[1],b[0]-a[0])
            t = i/(len(ps)-1)
            radius = (25+(weight-400)*.055)*(.77+.18*sin(pi*t)+.16*abs(sin(angle)))*scale**.55
            dx,dy = -sin(angle)*radius,cos(angle)*radius
            left.append((x+dx,y+dy)); right.append((x-dx,y-dy))
            angles.append(angle); radii.append(radius)
        def cap(i, start):
            x,y = ps[i]
            return [(x+radii[i]*cos(start-j*pi/5),y+radii[i]*sin(start-j*pi/5))
                    for j in range(1,5)]
        outline = left+cap(-1,angles[-1]+pi/2)+right[::-1]+cap(0,angles[0]-pi/2)
        offset = -width if ch=="⃗" else 0
        pts = [(round(x+offset),round(y)) for x,y in outline]
        if base.isalnum():
            # Off-curve controls join at implied midpoints with continuous tangents.
            pen.qCurveTo(*pts, None)
        else:
            pen.moveTo(pts[0])
            for pt in pts[1:]:
                pen.lineTo(pt)
        pen.closePath()
    g = pen.glyph()
    return g, (0 if ch=="⃗" else width, min(x for x,y in g.coordinates))


def master(path, weight):
    cmap = {ord(ch):glyph_name(ch) for ch in CHARS}
    glyphs, metrics = {".notdef":TTGlyphPen(None).glyph()}, {".notdef":(400,0)}
    for ch in CHARS:
        name = glyph_name(ch)
        glyphs[name],metrics[name] = ink(ch,weight)
        if ch in ALTS:
            glyphs[name+".alt"],metrics[name+".alt"] = ink(ch,weight,True)
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(list(glyphs))
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=900,descent=-370)
    fb.setupNameTable({"familyName":FAMILY,"styleName":"Regular" if weight==400 else "Bold",
                       "psName":"MarginPencil-"+str(weight),"version":"Version 2.0"})
    fb.setupOS2(sTypoAscender=900,sTypoDescender=-370,usWinAscent=940,usWinDescent=390,
                usWeightClass=weight)
    fb.setupPost()
    after = " ".join(glyph_name(ch) for ch in "aeioufr")
    rules = " ".join(f"sub @after {glyph_name(ch)}' by {glyph_name(ch)}.alt;" for ch in ALTS)
    addOpenTypeFeaturesFromString(fb.font,f"@after = [{after}]; feature calt {{ {rules} }} calt;")
    fb.save(path)


with TemporaryDirectory() as temp:
    doc = DesignSpaceDocument()
    axis = AxisDescriptor()
    axis.name,axis.tag,axis.minimum,axis.default,axis.maximum = "Weight","wght",400,400,740
    doc.addAxis(axis)
    for w in (400,740):
        path = Path(temp) / f"pencil-{w}.ttf"
        master(path,w)
        src = SourceDescriptor()
        src.name,src.path,src.familyName,src.location = str(w),str(path),FAMILY,{"Weight":w}
        doc.addSource(src)
    font,_,_ = varLib.build(doc)
    font.save(ROOT / "margin-pencil.ttf")
