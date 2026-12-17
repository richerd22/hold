"""OG image + touch icon for The Hold: a beige desk phone LCD reading ON HOLD, and the 300-3,400 Hz band. No brand marks."""
import os, sys, math
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("HOLD_OUT", "/home/claude/hold")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
W, Hh = 1200, 630
BG, INK, AMBER, LCD, LCDINK, MUTED, BEIGE = (22, 19, 14), (241, 232, 214), (255, 176, 32), (184, 212, 138), (29, 42, 18), (173, 159, 132), (214, 201, 168)
im = Image.new("RGB", (W, Hh), BG); d = ImageDraw.Draw(im)
d.rounded_rectangle([700, 90, 1140, 540], 28, fill=BEIGE)
d.rounded_rectangle([735, 125, 1105, 245], 8, fill=LCD)
d.text((760, 140), "ON HOLD 12:47", font=T("vt323-latin-400-normal", 54), fill=LCDINK)
d.text((760, 192), "You are caller 3", font=T("vt323-latin-400-normal", 40), fill=LCDINK)
d.rounded_rectangle([735, 275, 1105, 400], 6, fill=(42, 36, 24))
lo, hi = math.log10(20), math.log10(20000)
fx = lambda f: 755 + (math.log10(f) - lo) / (hi - lo) * 330
for k in range(48):
    f = 10 ** (math.log10(40) + k / 48 * (math.log10(16000) - math.log10(40)))
    e = .9 * math.exp(-abs(math.log2(f / 600)) / 2.4) * (0.08 if (f < 300 or f > 3400) else 1) + .05
    col = LCD if 300 <= f <= 3400 else (110, 100, 80)
    d.rectangle([fx(f) - 2, 390 - e * 100, fx(f) + 2, 390], fill=col)
d.rounded_rectangle([735, 430, 910, 505], 8, fill=(42, 36, 24)); d.text((775, 452), "HOLD", font=T("ibm-plex-mono-latin-600-normal", 26), fill=INK)
d.ellipse([882, 440, 898, 456], fill=AMBER)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((60, 70), "COLD.FYI DEEP DIVE NO. 27", font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
d.text((52, 100), "The", font=T("dm-serif-display-latin-400-normal", 130), fill=INK)
d.text((52, 238), "Hold", font=T("dm-serif-display-latin-400-normal", 220), fill=AMBER)
d.text((60, 548), "HOLD.COLD.FYI" + (f"  -  {n_src} SOURCES" if n_src else ""), font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
im.save(f"{OUT}/og.png")
ic = Image.new("RGB", (180, 180), BEIGE); dd = ImageDraw.Draw(ic); dd.rounded_rectangle([24, 50, 156, 110], 8, fill=LCD); dd.text((38, 60), "HOLD", font=T("vt323-latin-400-normal", 44), fill=LCDINK); dd.ellipse([120, 128, 140, 148], fill=AMBER); ic.save(f"{OUT}/apple-touch-icon.png")
print("og ok")
