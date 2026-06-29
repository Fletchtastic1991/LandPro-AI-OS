from backend.spatial_engine.geometry.polygon import geojson_to_acres


test_polygon = {
    "type": "Polygon",
    "coordinates": [[
        [-84.38798, 33.74899],
        [-84.38750, 33.74899],
        [-84.38750, 33.74940],
        [-84.38798, 33.74940],
        [-84.38798, 33.74899]
    ]]
}


acres = geojson_to_acres(test_polygon)

print(f"Acreage: {acres}")