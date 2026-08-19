"""
Generate realistic Blue Marble Earth textures for Smriti Kosha 3D Globe.
Creates earth_day.jpg, earth_bump.jpg, earth_specular.jpg, earth_night.jpg, earth_clouds.png
"""
import os
import math
from PIL import Image, ImageDraw, ImageFilter

OUTPUT_DIR = r"C:\Projects\Final sk\final_frontend\public\textures"
os.makedirs(OUTPUT_DIR, exist_ok=True)

W, H = 2048, 1024

def lat_lng_to_xy(lat, lng):
    x = int(((lng + 180) / 360.0) * W) % W
    y = int(((90 - lat) / 180.0) * H)
    return max(0, min(W - 1, x)), max(0, min(H - 1, y))

# Continental Anchor Points (lat, lng, radius_deg, color_type)
LAND_MASSES = [
    # Eurasia
    (50, 60, 45, "eurasia"), (60, 100, 40, "siberia"), (35, 105, 30, "china"),
    (20, 78, 18, "india"), (15, 100, 15, "se_asia"), (35, 35, 18, "mideast"),
    (48, 15, 20, "europe"), (60, 15, 15, "scandinavia"),
    # Africa
    (0, 20, 32, "africa"), (20, 15, 28, "sahara"), (-20, 25, 22, "safrica"), (10, 0, 18, "wafrica"),
    # North America
    (45, -100, 35, "namerica"), (55, -115, 30, "canada"), (32, -95, 22, "us_south"),
    (20, -100, 15, "mexico"), (65, -150, 18, "alaska"),
    # South America
    (-10, -60, 30, "amazon"), (-30, -65, 22, "samerica"), (5, -70, 16, "colombia"),
    # Australia & Oceania
    (-25, 135, 22, "australia"), (-35, 145, 14, "aus_east"), (-40, 175, 8, "nz"),
    (-5, 140, 10, "png"), (0, 115, 14, "indonesia"),
    # Japan & UK
    (36, 138, 10, "japan"), (55, -3, 8, "uk"), (65, -18, 6, "iceland"), (72, -40, 25, "greenland")
]

# 1. Earth Day Texture
day_img = Image.new("RGB", (W, H), (14, 42, 80)) # Ocean Deep Blue
day_draw = ImageDraw.Draw(day_img)

# Ocean gradient
for y in range(H):
    lat = 90 - (y / H) * 180
    r = int(10 + 12 * (1 - abs(lat)/90))
    g = int(35 + 30 * (1 - abs(lat)/90))
    b = int(75 + 40 * (1 - abs(lat)/90))
    day_draw.line([(0, y), (W, y)], fill=(r, g, b))

# Continents
for lat, lng, rad, ltype in LAND_MASSES:
    cx, cy = lat_lng_to_xy(lat, lng)
    rx = int((rad / 360.0) * W)
    ry = int((rad / 180.0) * H)
    
    if ltype in ("sahara", "mideast", "australia"):
        base_color = (194, 152, 92) # Ochre/Desert
    elif ltype in ("siberia", "canada", "greenland", "iceland"):
        base_color = (140, 170, 140) # Tundra/Snowy
    elif ltype in ("amazon", "india", "se_asia", "indonesia", "png"):
        base_color = (34, 110, 52) # Deep Tropical Green
    else:
        base_color = (55, 128, 68) # Temperate Green
        
    day_draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=base_color, outline=(80, 160, 100))

# Polar Ice Caps
day_draw.rectangle([0, 0, W, int(H * 0.08)], fill=(235, 245, 255))
day_draw.rectangle([0, int(H * 0.92), W, H], fill=(235, 245, 255))

day_img = day_img.filter(ImageFilter.GaussianBlur(radius=3))
day_img.save(os.path.join(OUTPUT_DIR, "earth_day.jpg"), quality=92)
print("Saved earth_day.jpg")

# 2. Earth Bump Texture (Grayscale Elevation)
bump_img = Image.new("L", (W, H), 40) # Flat ocean level
bump_draw = ImageDraw.Draw(bump_img)

for lat, lng, rad, _ in LAND_MASSES:
    cx, cy = lat_lng_to_xy(lat, lng)
    rx = int((rad / 360.0) * W)
    ry = int((rad / 180.0) * H)
    bump_draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=160)
    # Mountain peaks
    bump_draw.ellipse([cx - int(rx*0.4), cy - int(ry*0.4), cx + int(rx*0.4), cy + int(ry*0.4)], fill=230)

bump_img = bump_img.filter(ImageFilter.GaussianBlur(radius=4))
bump_img.save(os.path.join(OUTPUT_DIR, "earth_bump.jpg"), quality=90)
print("Saved earth_bump.jpg")

# 3. Earth Specular Map (White oceans = shiny, Black land = rough)
spec_img = Image.new("L", (W, H), 230) # Shiny oceans
spec_draw = ImageDraw.Draw(spec_img)

for lat, lng, rad, _ in LAND_MASSES:
    cx, cy = lat_lng_to_xy(lat, lng)
    rx = int((rad / 360.0) * W)
    ry = int((rad / 180.0) * H)
    spec_draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=25)

spec_img = spec_img.filter(ImageFilter.GaussianBlur(radius=3))
spec_img.save(os.path.join(OUTPUT_DIR, "earth_specular.jpg"), quality=90)
print("Saved earth_specular.jpg")

# 4. Earth Night Lights Texture (City clusters on dark continents)
night_img = Image.new("RGB", (W, H), (2, 4, 8)) # Space black
night_draw = ImageDraw.Draw(night_img)

CITIES = [
    # India
    (28.6, 77.2), (19.0, 72.8), (12.9, 77.5), (13.0, 80.2), (22.5, 88.3), (15.3, 75.7), (10.8, 76.2),
    # East Asia
    (35.6, 139.6), (31.2, 121.4), (39.9, 116.4), (22.3, 114.1), (37.5, 126.9), (30.2, 120.1),
    # Europe
    (51.5, -0.1), (48.8, 2.3), (52.5, 13.4), (41.9, 12.4), (40.4, -3.7), (55.7, 37.6),
    # Americas
    (40.7, -74.0), (34.0, -118.2), (41.8, -87.6), (19.4, -99.1), (-23.5, -46.6), (-34.6, -58.3),
    # Africa & Middle East
    (30.0, 31.2), (6.5, 3.3), (-26.2, 28.0), (25.2, 55.2), (24.7, 46.7),
    # Australia
    (-33.8, 151.2), (-37.8, 144.9), (-27.4, 153.0), (-31.9, 115.8)
]

for lat, lng in CITIES:
    cx, cy = lat_lng_to_xy(lat, lng)
    # City center golden light
    night_draw.ellipse([cx - 8, cy - 8, cx + 8, cy + 8], fill=(255, 230, 140))
    night_draw.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=(180, 130, 50))
    # Outer network scatter
    for i in range(12):
        ox = int(cx + (math.sin(i * 1.5) * 24))
        oy = int(cy + (math.cos(i * 1.5) * 16))
        night_draw.ellipse([ox - 2, oy - 2, ox + 2, oy + 2], fill=(255, 240, 160))

night_img = night_img.filter(ImageFilter.GaussianBlur(radius=2))
night_img.save(os.path.join(OUTPUT_DIR, "earth_night.jpg"), quality=90)
print("Saved earth_night.jpg")

# 5. Earth Clouds Texture (Transparent PNG with swirling cloud formations)
clouds_img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
clouds_draw = ImageDraw.Draw(clouds_img)

for i in range(150):
    lat = math.sin(i * 0.4) * 65
    lng = (i * 19.5) % 360 - 180
    cx, cy = lat_lng_to_xy(lat, lng)
    rx = int(45 + (i % 60))
    ry = int(22 + (i % 30))
    alpha = int(140 + (i % 100))
    clouds_draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=(255, 255, 255, alpha))

clouds_img = clouds_img.filter(ImageFilter.GaussianBlur(radius=5))
clouds_img.save(os.path.join(OUTPUT_DIR, "earth_clouds.png"))
print("Saved earth_clouds.png")
print("All 5 textures successfully generated!")
