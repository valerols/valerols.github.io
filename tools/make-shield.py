"""Make the site's emblem, src/assets/shield.png, from the original dragon shield: the dragon is removed, the
purple velvet is rebuilt beneath it, and a gold Jerusalem lattice cross is set in its place.

src/assets/shield.png is the single source for every shield on the site: the top bar shows it directly, and each
build (npm run build) makes the browser-tab and home-screen icons from it (tools/render-icons.mjs). To change the
emblem, replace or regenerate that one file.

Input: the original image (dragon.png, 1536 x 1536, kept outside the repository).
Run from the repository root:  python3 tools/make-shield.py path/to/dragon.png [path/to/mask-preview.png]
"""

import sys
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

src = Image.open(sys.argv[1]).convert("RGBA")
W, H = src.size
rgba = np.asarray(src).astype(np.float32)
rgb, alpha = rgba[..., :3], rgba[..., 3]


def _box(a, k, axis):
    """Mean over a window of k pixels along one axis (edges clamped), via cumulative sums."""
    pad = [(0, 0)] * a.ndim
    pad[axis] = (k // 2 + 1, k // 2)
    c = np.cumsum(np.pad(a, pad, mode="edge"), axis=axis)
    hi = np.take(c, range(k, c.shape[axis]), axis=axis)
    lo = np.take(c, range(0, c.shape[axis] - k), axis=axis)
    return (hi - lo) / k


def blur(a, r):
    """Approximate Gaussian blur of radius r (three box passes per axis); works on 2-D or RGB float arrays."""
    a = a.astype(np.float32)
    k = max(1, int(round(r * 1.15)) * 2 + 1)
    for axis in (0, 1):
        for _ in range(3):
            a = _box(a, k, axis)
    return a


# 1. The field: everything inside the inner gold line. The line is found row by row as the inner edge of the gold
#    border band on each side (the band holds the laurels and the braid); the crown and all borders lie outside.
R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
gold = (R > 120) & (G > 90) & (R - B > 40)
MARGIN = 10


def band_edge(xs, from_left):
    """Inner edge of the border band: walk in from the edge while the gold pixels stay close together."""
    xs = xs if from_left else xs[::-1]
    edge = xs[0]
    for x in xs[1:]:
        if abs(x - edge) > 40:
            break
        edge = x
    return edge


left = np.full(H, -1.0); right = np.full(H, -1.0)
for y in range(H):
    xs = np.where(gold[y])[0]
    if len(xs) >= 2 and xs[0] < 700 and xs[-1] > 836:
        left[y], right[y] = band_edge(xs, True), band_edge(xs, False)
rows = np.where(left >= 0)[0]
TOP = 0
for y in rows:                     # the top inner line: the last gold row of the top border, below the crown
    if y > 240 and gold[y, 400:1130].mean() > 0.6:
        TOP = y
inside_rows = rows[rows > TOP + 2]
# smooth the edges (a running median over 15 rows) so that stray gold does not dent the outline
def runmed(v, k=15):
    return np.array([np.median(v[max(0, i - k // 2): i + k // 2 + 1]) for i in range(len(v))])
L = runmed(left[inside_rows]); Rr = runmed(right[inside_rows])
mask = np.zeros((H, W), bool)
xx_row = np.arange(W)
for y, l, r in zip(inside_rows, L, Rr):
    if r - l > 2 * MARGIN + 4:
        mask[y] = (xx_row > l + MARGIN) & (xx_row < r - MARGIN)
mask[: TOP + MARGIN] = False
soft = np.clip(blur(mask.astype(np.float32), 2.5) * 1.3, 0, 1)

# 2. New velvet for the whole field: the colour of the field's own edge, carried inwards smoothly, with a fine felt
#    grain matched to a clean patch of the original.
known = (~mask) & (alpha > 200) & ~gold & (rgb.max(axis=2) - rgb.min(axis=2) > 28)
near = blur(mask.astype(np.float32), 25) > 0.01
w = (known & near).astype(np.float32)
fill = np.zeros_like(rgb)
for r in (8, 20, 45, 90, 180, 300):
    num = blur(rgb * w[..., None], r)
    den = blur(w, r)[..., None]
    est = num / np.maximum(den, 1e-6)
    take = (fill.sum(axis=2) == 0) & (den[..., 0] > 0.02)
    fill[take] = est[take]
fill[fill.sum(axis=2) == 0] = rgb[known & near].mean(axis=0)
fill = blur(fill, 40) * 0.5 + blur(fill, 8) * 0.5
patch = rgb[TOP + 20: TOP + 70, 380:640]                       # clean velvet just under the top line
hp = patch - blur(patch, 2)
rng0 = np.random.default_rng(7)
grain = blur(rng0.normal(0, 1, (H, W)).astype(np.float32), 0.5)   # one grain for all channels: no colour speckle
lum_sd = (hp @ np.array([0.2126, 0.7152, 0.0722])).std()
mottle = blur(rng0.normal(0, 1, (H, W)).astype(np.float32), 9)      # soft, larger-scale shading of the nap
mottle = mottle / mottle.std()
felt_l = grain / grain.std() * lum_sd * 0.45 + mottle * lum_sd * 0.55
fill = fill * (patch.mean(axis=(0, 1)) / np.maximum(fill[mask].mean(axis=0), 1))   # match the clean velvet's tone
felt = felt_l[..., None] * (fill / np.maximum(fill.mean(axis=2, keepdims=True), 1))
velvet = fill + felt
out = rgb * (1 - soft[..., None]) + velvet * soft[..., None]

# 3. The Jerusalem lattice cross (the drawing Valer supplied, on a 512 grid with bars 32 wide).
RECTS = [
    (240, 64, 272, 448), (64, 240, 448, 272),          # central cross
    (208, 64, 304, 96), (208, 416, 304, 448),          # T ends, top and bottom
    (64, 208, 96, 304), (416, 208, 448, 304),          # T ends, left and right
    (160, 112, 192, 400), (320, 112, 352, 400),        # inner verticals
    (112, 160, 400, 192), (112, 320, 400, 352),        # inner horizontals
]
size, cx, cy = 640, 768, 735                            # drawn size and centre on the 1536 image
scale = size / 384
cm = Image.new("L", (W, H), 0)
d = ImageDraw.Draw(cm)
for x0, y0, x1, y1 in RECTS:
    d.rectangle([cx + (x0 - 256) * scale, cy + (y0 - 256) * scale,
                 cx + (x1 - 256) * scale - 1, cy + (y1 - 256) * scale - 1], fill=255)
cross = np.asarray(cm.filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255

# 4. Gold: a raised surface lit from the upper left, with a soft highlight, fine grain and an engraved edge.
height = blur(cross, 7)
gy, gx = np.gradient(height)
nx, ny, nz = -gx * 9, -gy * 9, np.ones_like(gx)
n = np.sqrt(nx**2 + ny**2 + nz**2)
light = np.array([-0.55, -0.6, 0.58]); light /= np.linalg.norm(light)
diffuse = np.clip((nx * light[0] + ny * light[1] + nz * light[2]) / n, 0, 1)
half = light + np.array([0, 0, 1.0]); half /= np.linalg.norm(half)
spec = np.clip((nx * half[0] + ny * half[1] + nz * half[2]) / n, 0, 1) ** 40
yy, xx = np.mgrid[0:H, 0:W]
t = np.clip(((xx - (cx - size / 2)) + (yy - (cy - size / 2))) / (2 * size), 0, 1)[..., None]
base = (1 - t) * np.array([236, 205, 128]) + t * np.array([150, 108, 44])
rng = np.random.default_rng(1536)
grain = blur(rng.normal(0, 1, (H, W)).astype(np.float32), 0.7)[..., None] * 7
gold = base * (0.55 + 0.6 * diffuse[..., None]) + spec[..., None] * np.array([255, 240, 200]) * 0.55 + grain
edge = np.clip(blur(cross, 1.2) - blur(cross, 0.4), 0, 1) + np.clip(cross - blur(cross, 1.5), 0, 1) * 0.6
gold = gold * (1 - edge[..., None] * 0.55)

# 5. A soft shadow of the cross on the velvet, then the gold on top.
shadow = np.roll(np.roll(blur(cross, 6), 7, axis=0), 4, axis=1)
out = out * (1 - shadow[..., None] * 0.55)
out = out * (1 - cross[..., None]) + gold * cross[..., None]

res = np.dstack([np.clip(out, 0, 255), alpha]).astype(np.uint8)
Image.fromarray(res, "RGBA").resize((1024, 1024), Image.LANCZOS).save("src/assets/shield.png", optimize=True)
if len(sys.argv) > 2:
    Image.fromarray((mask * 255).astype(np.uint8)).save(sys.argv[2])
print("dragon pixels replaced:", int(mask.sum()))
