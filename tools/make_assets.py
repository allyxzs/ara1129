#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real weekly-tide UI: deep-blue background, foam/cyan accent,
the 7 day-columns of the selected week (week 6 of the demo: six 12-min
practice days, one rest day), the breathing circle, summary stats and
the six week cards. Deterministic: fixed fictional demo values.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (3, 15, 30)
PANEL = (10, 42, 72)
PANEL2 = (13, 58, 96)
LINE = (23, 80, 126)
FOAM = (232, 251, 255)
CYAN = (56, 189, 248)
TEAL = (94, 234, 212)
TEXT = (232, 251, 255)
MUTED = (147, 194, 224)
AMBER = (251, 191, 36)

# Demo plan values (intermediate, calm, 12 min/day, 6 weeks, from
# 2026-12-17): minutes per day and pattern per week.
WEEKS = [
    (1, 6, "3-1.5-4.5s", 240),
    (2, 7, "3.5-1.5-5s", 252),
    (3, 8, "3.5-2-5.5s", 258),
    (4, 10, "4-2-6s", 300),
    (5, 11, "4.5-2-6.5s", 300),
    (6, 12, "4.5-2.5-7s", 306),
]
DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, phase=0.0):
    """phase 0..1 drives the breathing orb and the foam line (gif)."""
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # ambient deep-water glows
    d.ellipse([w - 560, -280, w + 160, 300], fill=(11, 58, 99, 110))
    d.ellipse([-280, 320, 340, 800], fill=(6, 48, 79, 100))
    # wave orb mark
    d.ellipse([48, 38, 122, 112], outline=CYAN, width=3, fill=(14, 90, 138, 120))
    foam_y = 72 + int(6 * math.sin(phase * 2 * math.pi))
    d.ellipse([52, foam_y, 118, foam_y + 12], fill=(232, 251, 255, 230))
    d.text((140, 40), "ARA 1129 · Breathing Plan", font=font(40, True), fill=TEXT)
    d.text((142, 92), "A gradual weekly tide: inhale-hold-exhale patterns that rise slowly",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=CYAN)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(3, 35, 60))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)

    # tide panel (left): week 6, six 12-min practice days + rest Sunday
    tx0, ty0, tx1, ty1 = 48, 146, 792, 452
    rounded(d, [tx0, ty0, tx1, ty1], 22, fill=PANEL, outline=LINE, width=2)
    d.text((tx0 + 24, ty0 + 18), "Tide of the week — week 6", font=font(22, True), fill=TEXT)
    base = ty1 - 52
    slot = (tx1 - tx0 - 48) / 7
    for i, day in enumerate(DAYS):
        practice = i < 6
        cx = tx0 + 24 + slot * i + slot / 2
        col_h = 152 + int(8 * math.sin(phase * 2 * math.pi + i * 0.7)) if practice else 46
        bw = 62
        rounded(d, [cx - bw / 2, base - col_h, cx + bw / 2, base], 12,
                fill=(29, 127, 184) if practice else (18, 58, 92))
        rounded(d, [cx - bw / 2, base - col_h, cx + bw / 2, base - col_h + 10], 5,
                fill=FOAM if practice else (147, 194, 224, 110))
        label = "12 min" if practice else "rest"
        tw = d.textlength(label, font=font(16, True))
        d.text((cx - tw / 2, base - col_h - 28), label, font=font(16, True),
               fill=TEXT if practice else MUTED)
        tw = d.textlength(day, font=font(15))
        d.text((cx - tw / 2, base + 12), day, font=font(15), fill=MUTED)

    # breathing circle panel (right)
    cx0, cy0, cx1, cy1 = 808, 146, 1232, 452
    rounded(d, [cx0, cy0, cx1, cy1], 22, fill=PANEL, outline=LINE, width=2)
    d.text((cx0 + 24, cy0 + 18), "Breathing circle", font=font(22, True), fill=TEXT)
    ocx, ocy = cx0 + 118, cy0 + 178
    d.ellipse([ocx - 88, ocy - 88, ocx + 88, ocy + 88], outline=(94, 234, 212, 160), width=2)
    scale = 1 + 0.42 * (0.5 - 0.5 * math.cos(phase * 2 * math.pi))
    r = 48 * scale
    d.ellipse([ocx - r, ocy - r, ocx + r, ocy + r], fill=(56, 189, 248, 235))
    d.ellipse([ocx - r * 0.55, ocy - r * 0.75, ocx - r * 0.1, ocy - r * 0.3],
              fill=(232, 251, 255, 200))
    # phase label follows the cycle: inhale 4.5 / hold 2.5 / exhale 7 of 14s
    frac = phase % 1.0
    if frac < 4.5 / 14:
        lab, secs = "Inhale", "4.5s"
    elif frac < 7 / 14:
        lab, secs = "Hold", "2.5s"
    else:
        lab, secs = "Exhale", "7s"
    d.text((cx0 + 228, cy0 + 96), f"{lab} · {secs}", font=font(27, True), fill=TEAL)
    d.text((cx0 + 228, cy0 + 138), "Pattern 4.5-2.5-7s", font=font(16), fill=MUTED)
    d.text((cx0 + 228, cy0 + 164), "Cycle 14s", font=font(16), fill=MUTED)
    d.text((cx0 + 228, cy0 + 190), "4.3 breaths/min", font=font(16), fill=MUTED)
    rounded(d, [cx0 + 228, cy0 + 224, cx0 + 384, cy0 + 266], 21, fill=CYAN)
    d.text((cx0 + 254, cy0 + 234), "Start circle", font=font(16, True), fill=(3, 35, 60))

    # summary stats
    stats = [("324 min", "Total minutes"), ("1656", "Total breaths"),
             ("36", "Practice days"), ("4.5-2.5-7s", "Final pattern")]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 470, x + sw, 562], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 486), v, font=font(34, True), fill=CYAN)
        d.text((x + 20, 532), k, font=font(16), fill=MUTED)

    # week cards
    cw = (w - 96 - 5 * 14) // 6
    for i, (wk, minutes, pat, breaths) in enumerate(WEEKS):
        x = 48 + i * (cw + 14)
        y = 582
        sel = i == 5
        rounded(d, [x, y, x + cw, y + 128], 18, fill=PANEL2 if sel else PANEL,
                outline=TEAL if sel else LINE, width=3 if sel else 2)
        d.text((x + 16, y + 12), f"WEEK {wk}", font=font(14, True), fill=TEAL)
        d.text((x + 16, y + 34), pat, font=font(21, True), fill=TEXT)
        d.text((x + 16, y + 68), f"{minutes} min/day", font=font(15), fill=MUTED)
        d.text((x + 16, y + 92), f"{breaths} breaths/week", font=font(15), fill=MUTED)

    d.text((48, 736), "Local only · 127.0.0.1:11290 · not medical advice — stop if dizzy; asthma/pregnancy/chest pain: see a professional",
           font=font(16), fill=(253, 233, 192))
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(phase=0.18).save(ASSETS / "print.png")
    frames = []
    for i in range(28):  # ~2.8 s loop: one full breath of the orb
        frames.append(draw_frame(phase=i / 28).resize((768, 480))
                      .convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
