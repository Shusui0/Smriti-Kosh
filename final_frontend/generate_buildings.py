"""
Generate GeoJSON architectural footprint stubs for 3D globe visualization.
"""
import os
import json

BUILDINGS_DIR = r"C:\Projects\Final sk\final_frontend\public\data\buildings"
os.makedirs(BUILDINGS_DIR, exist_ok=True)

COUNTRIES = {
    "India": [
        {"name": "Hampi Virupaksha Temple Complex", "lat": 15.3350, "lng": 76.4600, "height": 45, "type": "sacred_temple"},
        {"name": "Brihadisvara Temple Sanctuary", "lat": 10.7828, "lng": 79.1318, "height": 66, "type": "granite_shikara"},
        {"name": "Padmanabhaswamy Treasury Gopuram", "lat": 8.4831, "lng": 76.9436, "height": 35, "type": "dravidian_gopuram"},
        {"name": "Ellora Kailasa Rock-Cut Monolith", "lat": 20.0238, "lng": 75.1793, "height": 32, "type": "rock_cut_temple"},
        {"name": "Konark Sun Chariot Sanctum", "lat": 19.8876, "lng": 86.0945, "height": 38, "type": "kalinga_sanctuary"}
    ],
    "Japan": [
        {"name": "Kinkaku-ji Golden Pavilion", "lat": 35.0394, "lng": 135.7292, "height": 28, "type": "zen_pavilion"},
        {"name": "Horyu-ji Pagoda Complex", "lat": 34.6141, "lng": 135.7356, "height": 32, "type": "timber_pagoda"},
        {"name": "Itsukushima Torii Gateway", "lat": 34.2960, "lng": 132.3198, "height": 16, "type": "torii_shrine"}
    ],
    "Brazil": [
        {"name": "Teatro Amazonas Opera Dome", "lat": -3.1303, "lng": -60.0234, "height": 30, "type": "renaissance_dome"},
        {"name": "Sao Francisco de Assis Gold Sanctuary", "lat": -20.3856, "lng": -43.5034, "height": 25, "type": "baroque_basilica"}
    ],
    "France": [
        {"name": "Mont-Saint-Michel Abbey Spire", "lat": 48.6360, "lng": -1.5115, "height": 92, "type": "gothic_abbey"},
        {"name": "Pont du Gard Aqueduct Tier", "lat": 43.9476, "lng": 4.5350, "height": 48, "type": "roman_aqueduct"}
    ],
    "Italy": [
        {"name": "Pantheon Oculum Dome", "lat": 41.8986, "lng": 12.4769, "height": 43, "type": "roman_rotunda"},
        {"name": "Florence Santa Maria del Fiore Dome", "lat": 43.7731, "lng": 11.2560, "height": 114, "type": "renaissance_duomo"}
    ],
    "Mexico": [
        {"name": "Chichen Itza El Castillo Pyramid", "lat": 20.6843, "lng": -88.5678, "height": 30, "type": "mayan_pyramid"},
        {"name": "Teotihuacan Pyramid of the Sun", "lat": 19.6925, "lng": -98.8437, "height": 65, "type": "mesoamerican_temple"},
        {"name": "Palenque Temple of the Inscriptions", "lat": 17.4838, "lng": -92.0463, "height": 24, "type": "mayan_tomb"}
    ]
}

for country, monuments in COUNTRIES.items():
    features = []
    for m in monuments:
        # Create footprint polygon quad around coordinate
        lat, lng, height = m["lat"], m["lng"], m["height"]
        delta = 0.008
        poly_coords = [
            [lng - delta, lat - delta],
            [lng + delta, lat - delta],
            [lng + delta, lat + delta],
            [lng - delta, lat + delta],
            [lng - delta, lat - delta]
        ]
        feat = {
            "type": "Feature",
            "properties": {
                "name": m["name"],
                "height": height,
                "type": m["type"],
                "country": country
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [poly_coords]
            }
        }
        features.append(feat)

    geojson_obj = {
        "type": "FeatureCollection",
        "features": features
    }
    file_path = os.path.join(BUILDINGS_DIR, f"{country}.geojson")
    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(geojson_obj, f, indent=2)
    print(f"Saved {country}.geojson with {len(features)} structures")

print("All building footprints generated!")
