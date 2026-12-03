"""Render paku tekan 3D (ray-marching SDF) untuk catatan manfaat di hero."""
import numpy as np
from PIL import Image, ImageFilter

N = 640  # render size (downsampled later)

def norm(v): return v / np.linalg.norm(v, axis=-1, keepdims=True)

def rot_x(a):
    c, s = np.cos(a), np.sin(a); return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def rot_z(a):
    c, s = np.cos(a), np.sin(a); return np.array([[c,-s,0],[s,c,0],[0,0,1]])

def sd_round_cyl(p, r, h, rr):
    q = np.stack([np.linalg.norm(p[..., [0, 2]], axis=-1) - r + rr, np.abs(p[..., 1]) - h + rr], -1)
    return np.minimum(np.maximum(q[..., 0], q[..., 1]), 0) + np.linalg.norm(np.maximum(q, 0), axis=-1) - rr

def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)

TILT = rot_z(np.radians(-10)) @ rot_x(np.radians(4))
def scene(p):
    p = p @ TILT  # tilt pin a little
    head = sd_round_cyl(p - [0, 0.76, 0], 0.44, 0.19, 0.16)
    # waisted neck: radius shrinks toward middle
    y = p[..., 1]
    neckr = 0.17 + 0.06 * ((y - 0.38) / 0.25) ** 2
    neck = np.maximum(np.linalg.norm(p[..., [0, 2]], axis=-1) - neckr, np.abs(y - 0.38) - 0.3)
    base = sd_round_cyl(p - [0, 0.12, 0], 0.34, 0.07, 0.06)
    d = smin(head, neck, 0.08)
    d = smin(d, base, 0.06)
    return d

def normal(p):
    e = 1e-3
    ex = np.array([e, 0, 0]); ey = np.array([0, e, 0]); ez = np.array([0, 0, e])
    n = np.stack([scene(p + ex) - scene(p - ex), scene(p + ey) - scene(p - ey), scene(p + ez) - scene(p - ez)], -1)
    return norm(n)

def render(base_rgb):
    base = np.array(base_rgb) / 255.0
    # camera looking down at ~48 degrees
    cam = np.array([0.0, 2.6, 2.35])
    target = np.array([0, 0.45, 0])
    fwd = norm(target - cam); right = norm(np.cross(fwd, [0, 1, 0])); up = np.cross(right, fwd)
    xs = np.linspace(-1, 1, N); X, Y = np.meshgrid(xs, -xs)
    fov = 0.36
    dirs = norm(fwd + X[..., None] * right * fov + Y[..., None] * up * fov)
    t = np.zeros((N, N)); hit = np.zeros((N, N), bool)
    for _ in range(140):
        p = cam + dirs * t[..., None]
        d = scene(p)
        hit |= d < 1e-4
        t = np.where(hit, t, t + d * 0.9)
    t = np.minimum(t, 10)
    p = cam + dirs * t[..., None]
    n = normal(p)
    v = -dirs
    key = norm(np.array([-0.55, 1.0, 0.55]))
    fill = norm(np.array([0.8, 0.4, 0.6]))
    diff = np.clip((n @ key) * 0.8 + 0.2, 0, 1)
    diff2 = np.clip(n @ fill, 0, 1) * 0.25
    h = norm(key + v)
    spec = np.clip(np.sum(n * h, -1), 0, 1) ** 90 * 1.1
    spec_soft = np.clip(np.sum(n * h, -1), 0, 1) ** 12 * 0.18
    fres = (1 - np.clip(np.sum(n * v, -1), 0, 1)) ** 3
    # ambient occlusion
    ao = np.ones((N, N))
    for i, s in enumerate([0.03, 0.06, 0.1, 0.15]):
        ao -= (s - scene(p + n * s)) * (1.6 / (i + 1))
    ao = np.clip(ao, 0.35, 1)
    # subsurface-ish glow: brighter, more saturated color in grazing angles
    light = base * (0.28 + diff[..., None] * 0.85 + diff2[..., None]) * ao[..., None]
    light = light + fres[..., None] * (base * 0.55 + 0.12)
    light = light + (spec + spec_soft)[..., None]
    col = np.clip(light, 0, 1)
    alpha = hit.astype(float)
    img = np.dstack([col, alpha])
    im = Image.fromarray((img * 255).astype(np.uint8), "RGBA")
    # soft colored contact shadow/glow under the pin
    sh = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    from PIL import ImageDraw
    dr = ImageDraw.Draw(sh)
    cx, cy = N * 0.54, N * 0.74
    dr.ellipse([cx - N * 0.24, cy - N * 0.08, cx + N * 0.24, cy + N * 0.08],
               fill=tuple(int(c * 255 * 0.8) for c in base) + (150,))
    dr.ellipse([cx - N * 0.13, cy - N * 0.045, cx + N * 0.13, cy + N * 0.045], fill=(20, 20, 30, 120))
    sh = sh.filter(ImageFilter.GaussianBlur(N * 0.035))
    out = Image.alpha_composite(sh, im)
    # antialias: render is big, downsample
    return out.resize((160, 160), Image.LANCZOS)

# Jalankan dari folder proyek: python3 tools/render-pin.py
warna = {"jingga": (255, 96, 52), "biru": (58, 104, 246), "ungu": (139, 86, 246)}
for nama, c in warna.items():
    render(c).save(f"public/pin/pin-{nama}.webp", quality=92)
    print("public/pin/pin-%s.webp" % nama)
