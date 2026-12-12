from PIL import Image, ImageDraw, ImageFilter
import math


W = H = 1024


def radial_mask(w, h, soft=0.0):
    mask = Image.new("L", (w, h), 0)
    px = mask.load()
    cx, cy = (w - 1) / 2, (h - 1) / 2
    rx, ry = max(cx, 1), max(cy, 1)
    for y in range(h):
        for x in range(w):
            nx = (x - cx) / rx
            ny = (y - cy) / ry
            d = math.sqrt(nx * nx + ny * ny)
            if d >= 1:
                continue
            if soft <= 0:
                px[x, y] = 255
            else:
                edge = (1 - d) / soft
                px[x, y] = int(255 * min(1.0, max(0.0, edge)))
    return mask


def oval(base, box, color, edge=0.08):
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    patch = Image.new("RGBA", (w, h), (*color, 255))
    mask = radial_mask(w, h, soft=edge)
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    layer.paste(patch, (x0, y0), mask)
    return Image.alpha_composite(base, layer)


rgba = Image.new("RGBA", (W, H), (255, 255, 255, 255))

# Shirt
rgba = oval(rgba, (140, 640, 884, 1120), (12, 78, 205), edge=0.12)
rgba = oval(rgba, (260, 700, 500, 980), (48, 110, 230), edge=0.35)

# Neck
rgba = oval(rgba, (440, 560, 584, 720), (96, 56, 36), edge=0.1)

# Head
rgba = oval(rgba, (318, 190, 706, 650), (86, 48, 30), edge=0.06)
# Soft shade / light only — no facial features
rgba = oval(rgba, (300, 240, 470, 580), (52, 28, 16), edge=0.4)
rgba = oval(rgba, (500, 230, 690, 520), (130, 86, 56), edge=0.45)

# Ears
rgba = oval(rgba, (286, 360, 348, 470), (92, 54, 34), edge=0.12)
rgba = oval(rgba, (676, 360, 738, 470), (92, 54, 34), edge=0.12)

# Hair
rgba = oval(rgba, (312, 150, 712, 420), (20, 12, 9), edge=0.1)
rgba = oval(rgba, (308, 280, 390, 500), (20, 12, 9), edge=0.18)
rgba = oval(rgba, (634, 280, 716, 500), (20, 12, 9), edge=0.18)
rgba = oval(rgba, (390, 165, 560, 260), (48, 34, 26), edge=0.4)

# Collar shadow
rgba = oval(rgba, (390, 640, 634, 740), (8, 48, 140), edge=0.35)

out = rgba.convert("RGB")
path = r"C:\Users\HP\Desktop\Poppintech\assets\photo\promise-portrait.jpg"
out.save(path, "JPEG", quality=94, optimize=True)
print("saved", path, out.size)
