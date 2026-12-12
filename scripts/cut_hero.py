"""Knock the studio black and blue streak out of the hero photo."""

from pathlib import Path

from PIL import Image

source = Path(r"c:\Users\HP\Desktop\Poppintech\assets\photo\hero.jpg")
dest = Path(r"c:\Users\HP\Desktop\Poppintech\assets\photo\hero.png")

image = Image.open(source).convert("RGBA")
width, height = image.size
pixels = image.load()


def is_background(red, green, blue):
    if max(red, green, blue) <= 14:
        return True
    # Blue streak in the empty studio, not the phone screen or skin.
    if red < 22 and blue > 24 and blue > red + 18 and blue >= green and green < 90:
        return True
    return False


seen = bytearray(width * height)
queue = []


def consider(x, y):
    index = y * width + x
    if seen[index]:
        return
    red, green, blue, _alpha = pixels[x, y]
    if not is_background(red, green, blue):
        return
    seen[index] = 1
    queue.append((x, y))


for x in range(width):
    consider(x, 0)
    consider(x, height - 1)
for y in range(height):
    consider(0, y)
    consider(width - 1, y)

head = 0
while head < len(queue):
    x, y = queue[head]
    head += 1
    pixels[x, y] = (0, 0, 0, 0)
    if x > 0:
        consider(x - 1, y)
    if x + 1 < width:
        consider(x + 1, y)
    if y > 0:
        consider(x, y - 1)
    if y + 1 < height:
        consider(x, y + 1)

def is_skin(red, green, blue):
    return red > 40 and red + 12 >= green and red > blue + 6


# Clear the blue streak from the right edge, stopping at the fingers.
queue = []
seen = bytearray(width * height)


def consider_streak(x, y):
    index = y * width + x
    if seen[index]:
        return
    red, green, blue, alpha = pixels[x, y]
    if alpha == 0 or is_skin(red, green, blue):
        return
    if max(red, green, blue) > 80 and not (blue > red + 20 and blue > green):
        return
    seen[index] = 1
    queue.append((x, y))


for y in range(height):
    consider_streak(width - 1, y)

head = 0
while head < len(queue):
    x, y = queue[head]
    head += 1
    pixels[x, y] = (0, 0, 0, 0)
    if x > 560:
        consider_streak(x - 1, y)
    if x + 1 < width:
        consider_streak(x + 1, y)
    if y > 0:
        consider_streak(x, y - 1)
    if y + 1 < height:
        consider_streak(x, y + 1)

# Bright blue island left beside the fingers after the dark studio was removed.
seeds = []
for y in range(height):
    for x in range(641, width):
        red, green, blue, alpha = pixels[x, y]
        if alpha and blue > 120 and blue > red + 60 and blue > green and red < 80:
            seeds.append((x, y))

seen = bytearray(width * height)
queue = list(seeds)
for x, y in seeds:
    seen[y * width + x] = 1


def streak_neighbor(x, y):
    index = y * width + x
    if seen[index] or x <= 640:
        return
    red, green, blue, alpha = pixels[x, y]
    if alpha == 0 or is_skin(red, green, blue):
        return
    if max(red, green, blue) > 70 and not (blue > red + 15):
        return
    seen[index] = 1
    queue.append((x, y))


head = 0
while head < len(queue):
    x, y = queue[head]
    head += 1
    pixels[x, y] = (0, 0, 0, 0)
    if x > 641:
        streak_neighbor(x - 1, y)
    if x + 1 < width:
        streak_neighbor(x + 1, y)
    if y > 0:
        streak_neighbor(x, y - 1)
    if y + 1 < height:
        streak_neighbor(x, y + 1)

for y in range(height):
    for x in range(700, width):
        red, green, blue, alpha = pixels[x, y]
        if alpha and not is_skin(red, green, blue):
            pixels[x, y] = (0, 0, 0, 0)

image.save(dest)
opaque = sum(1 for pixel in image.getdata() if pixel[3] > 0)
print("saved", dest, "opaque", opaque, "of", width * height)
