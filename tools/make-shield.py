"""Draw the site's emblem, src/assets/shield.png: a Byzantine-style shield with two horns at the top, a field of
violet silk woven with roundels, a broad gold rim set with pearls and cabochon gems, and a gold Jerusalem lattice
cross. Everything is drawn by this script (no input image).

src/assets/shield.png is the single source for every shield on the site: the top bar shows it, and each build makes
the browser-tab and home-screen icons from it (tools/render-icons.mjs).
Run from the repository root:  python3 tools/make-shield.py [output.png]
"""

import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

N = 1536
rng = np.random.default_rng(1453)
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)


def _box(a, k, axis):
    pad = [(0, 0)] * a.ndim
    pad[axis] = (k // 2 + 1, k // 2)
    c = np.cumsum(np.pad(a, pad, mode="edge"), axis=axis)
    return (np.take(c, range(k, c.shape[axis]), axis=axis) - np.take(c, range(0, c.shape[axis] - k), axis=axis)) / k


def blur(a, r):
    """Approximate Gaussian blur (three box passes per axis)."""
    a = a.astype(np.float32)
    k = max(1, int(round(r * 1.15)) * 2 + 1)
    for axis in (0, 1):
        for _ in range(3):
            a = _box(a, k, axis)
    return a


def bez(p0, p1, p2, p3, n=80):
    t = np.linspace(0, 1, n)[:, None]
    p0, p1, p2, p3 = map(np.array, (p0, p1, p2, p3))
    return (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t**2 * p2 + t**3 * p3


# --- outline: two horns at the top corners, a dip between them, sides curving to a point -------------------------
right = np.vstack([
    bez((768, 250), (980, 250), (1180, 215), (1300, 130)),        # top edge, rising to the right horn
    bez((1300, 130), (1262, 330), (1310, 760), (1190, 1020)),     # right side
    bez((1190, 1020), (1100, 1215), (905, 1355), (768, 1455)),    # down to the point
])
outline = np.vstack([right, np.column_stack([N - right[::-1, 0], right[::-1, 1]])])
img = Image.new("L", (N, N), 0)
ImageDraw.Draw(img).polygon([tuple(p) for p in outline], fill=255)
M = np.asarray(img.filter(ImageFilter.GaussianBlur(1))).astype(np.float32) / 255


def erode(mask, px):
    """Shrink a mask by roughly px pixels."""
    return (blur(mask, px * 0.36) > 0.985).astype(np.float32)


def soften(mask, r=1.0):
    return np.clip(blur(mask, r), 0, 1)


inner = soften(erode(M, 118))            # the silk field
band = np.clip(M - inner, 0, 1)          # the gold rim


def lit(height, strength, shininess=40):
    """Diffuse and specular light on a height map, lit from the upper left."""
    gy, gx = np.gradient(height)
    nx, ny, nz = -gx * strength, -gy * strength, np.ones_like(gx)
    n = np.sqrt(nx**2 + ny**2 + nz**2)
    L = np.array([-0.5, -0.62, 0.6]); L /= np.linalg.norm(L)
    Hh = L + np.array([0, 0, 1.0]); Hh /= np.linalg.norm(Hh)
    diff = np.clip((nx * L[0] + ny * L[1] + nz * L[2]) / n, 0, 1)
    spec = np.clip((nx * Hh[0] + ny * Hh[1] + nz * Hh[2]) / n, 0, 1) ** shininess
    return diff, spec


def gold(mask, bevel, strength=10.0):
    """Gold over the mask: bevelled edges, warm gradient, grain and a little patina."""
    diff, spec = lit(blur(mask, bevel), strength)
    t = np.clip((xx + yy) / (2 * N), 0, 1)[..., None]
    base = (1 - t) * np.array([240, 208, 130]) + t * np.array([158, 112, 46])
    patina = blur(rng.normal(0, 1, (N, N)), 18)[..., None]
    grain = blur(rng.normal(0, 1, (N, N)), 0.7)[..., None]
    col = base * (0.5 + 0.68 * diff[..., None]) * (1 + 0.5 * patina) + grain * 6
    return col + spec[..., None] * np.array([255, 244, 205]) * 0.6


out = np.zeros((N, N, 3), np.float32)

# --- field: violet silk with a woven pattern of roundels ----------------------------------------------------------
glow = np.exp(-(((xx - 700) / 620) ** 2 + ((yy - 560) / 680) ** 2))
silk = np.array([58, 22, 104]) * (0.62 + 0.75 * glow[..., None])
S = 236                                                           # spacing of the roundels
u = (xx - 768 + S / 2) % S - S / 2
v = (yy - 720 + S / 2) % S - S / 2
rad = np.sqrt(u**2 + v**2)
ring = np.exp(-(((rad - 92) / 5.5) ** 2)) + 0.7 * np.exp(-(((rad - 74) / 2.5) ** 2))
dots = np.exp(-(((rad - 83) / 4) ** 2)) * (np.cos(np.arctan2(v, u) * 16) > 0.55)
u2, v2 = (xx - 768) % S - S / 2, (yy - 720) % S - S / 2          # small quatrefoils between the roundels
quat = np.exp(-((np.sqrt(u2**2 + v2**2) - 20) / 5) ** 2)
motif = np.clip(ring + dots * 0.8 + quat * 0.8, 0, 1)
twill = 0.5 + 0.5 * np.sin((xx + yy) * 1.25)                      # the diagonal of the weave
thread = blur(rng.normal(0, 1, (N, N)), 0.6)
silk = silk * (1 + 0.10 * (twill[..., None] - 0.5) + 0.07 * thread[..., None])
silk = silk + motif[..., None] * np.array([150, 112, 70]) * 0.5 * (0.6 + 0.4 * twill[..., None])   # gold-thread motif
sunk = 0.45 + 0.55 * np.clip(blur(inner, 26) * 1.15, 0, 1)        # the field sits below the rim
out = silk * sunk[..., None]

# --- rim: a broad gold band with two engraved lines ---------------------------------------------------------------
rim = gold(M, 16, 14.0)
for inset, width in ((14, 3.0), (104, 3.0)):
    line = np.clip(soften(erode(M, inset)) - soften(erode(M, inset + width)), 0, 1)
    rim = rim * (1 - 0.5 * line[..., None])
out = out * (1 - band[..., None]) + rim * band[..., None]
lip = np.clip(soften(erode(M, 112), 2) - inner, 0, 1)             # the rim's inner lip catches the light
out = out + lip[..., None] * np.array([70, 55, 25])


def contour(mask, step):
    """Points along a mask's edge, evenly spaced (the shape is star-shaped around its centre)."""
    edge = (mask > 0.5) & ~((np.roll(mask, 1, 0) > 0.5) & (np.roll(mask, -1, 0) > 0.5) & (np.roll(mask, 1, 1) > 0.5) & (np.roll(mask, -1, 1) > 0.5))
    ys, xs = np.nonzero(edge)
    order = np.argsort(np.arctan2(ys - 760, xs - 768))
    pts = np.column_stack([xs[order], ys[order]]).astype(np.float32)
    keep, acc = [pts[0]], 0.0
    for a, b in zip(pts, pts[1:]):
        acc += float(np.hypot(*(b - a)))
        if acc >= step:
            keep.append(b); acc = 0.0
    return np.array(keep)


def sphere(cx, cy, r, colour, shine=0.9, flat=1.0):
    """A pearl or cabochon: a shaded dome with a highlight and a soft shadow beneath."""
    x0, x1, y0, y1 = int(cx - r - 8), int(cx + r + 9), int(cy - r - 8), int(cy + r + 12)
    X, Y = xx[y0:y1, x0:x1] - cx, yy[y0:y1, x0:x1] - cy
    d = np.sqrt(X**2 + (Y / flat) ** 2) / r
    a = np.clip((1 - d) * r / 1.5, 0, 1)
    z = np.sqrt(np.clip(1 - d**2, 0, 1))
    diff = np.clip(-0.5 * X / r - 0.62 * Y / r / flat + 0.6 * z, 0, 1)
    hl = np.exp(-(((X + 0.34 * r) / (0.26 * r)) ** 2 + ((Y + 0.38 * r * flat) / (0.2 * r * flat)) ** 2))
    col = np.array(colour)[None, None] * (0.32 + 0.85 * diff[..., None]) + hl[..., None] * 255 * shine
    sh = np.exp(-(((X - 2) / (r * 1.05)) ** 2 + ((Y - 5) / (r * 1.05 * flat)) ** 2) * 1.6) * 0.5
    reg = out[y0:y1, x0:x1]
    reg[:] = reg * (1 - sh[..., None] * (1 - a[..., None]))
    reg[:] = reg * (1 - a[..., None]) + col * a[..., None]


# --- pearls along the rim, and cabochons in gold settings ---------------------------------------------------------
mid = erode(M, 59)
gem_pts = contour(mid, 1)
GEMS = [(184, 24, 44), (22, 120, 78), (30, 62, 168)]             # garnet, emerald, sapphire
ang = np.degrees(np.arctan2(gem_pts[:, 1] - 760, gem_pts[:, 0] - 768))
targets = [-90, -52, -128, -8, -172, 38, 142, 72, 108, 90]        # top centre, the horns, the sides, the point
gems = [gem_pts[np.argmin(np.abs(((ang - t + 180) % 360) - 180))] for t in targets]
for cx, cy in contour(mid, 33):
    if min(np.hypot(cx - g[0], cy - g[1]) for g in gems) > 50:
        sphere(cx, cy, 12.5, (236, 228, 214), shine=0.75)
for i, (cx, cy) in enumerate(gems):
    big = 30 if i in (0, 9) else 25
    dsk = np.clip((big + 11 - np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)) / 1.5, 0, 1)   # the gold setting
    setting = gold(dsk, 4, 16.0)
    out = out * (1 - dsk[..., None]) + setting * dsk[..., None]
    sphere(cx, cy, big, GEMS[i % 3], shine=0.85)

# --- the Jerusalem lattice cross in raised gold, with a garnet at its centre --------------------------------------
RECTS = [(240, 64, 272, 448), (64, 240, 448, 272), (208, 64, 304, 96), (208, 416, 304, 448), (64, 208, 96, 304),
         (416, 208, 448, 304), (160, 112, 192, 400), (320, 112, 352, 400), (112, 160, 400, 192), (112, 320, 400, 352)]
size, cx0, cy0 = 590, 768, 760
sc = size / 384
cimg = Image.new("L", (N, N), 0)
dr = ImageDraw.Draw(cimg)
for x0, y0, x1, y1 in RECTS:
    dr.rounded_rectangle([cx0 + (x0 - 256) * sc, cy0 + (y0 - 256) * sc, cx0 + (x1 - 256) * sc, cy0 + (y1 - 256) * sc], radius=5, fill=255)
cross = np.asarray(cimg.filter(ImageFilter.GaussianBlur(1))).astype(np.float32) / 255
shadow = np.roll(np.roll(blur(cross, 8), 10, 0), 6, 1)
out = out * (1 - 0.6 * shadow[..., None] * (1 - cross[..., None]))
cgold = gold(cross, 7, 12.0)
groove = np.clip(blur(cross, 5) - 0.86, 0, 1) * 6                 # a fine engraved line down each bar
cgold = cgold * (1 - 0.18 * np.clip(groove, 0, 1)[..., None])
out = out * (1 - cross[..., None]) + cgold * cross[..., None]
dsk = np.clip((34 - np.sqrt((xx - cx0) ** 2 + (yy - cy0) ** 2)) / 1.5, 0, 1)
out = out * (1 - dsk[..., None]) + gold(dsk, 4, 16.0) * dsk[..., None]
sphere(cx0, cy0, 24, GEMS[0], shine=0.85)

# --- a thin dark edge, then save ----------------------------------------------------------------------------------
edge = np.clip(M - soften(erode(M, 3)), 0, 1)
out = out * (1 - 0.45 * edge[..., None])
rgba = np.dstack([np.clip(out, 0, 255), M * 255]).astype(np.uint8)
target = sys.argv[1] if len(sys.argv) > 1 else "src/assets/shield.png"
Image.fromarray(rgba, "RGBA").resize((1024, 1024), Image.LANCZOS).save(target, optimize=True)
print("saved", target)
