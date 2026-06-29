from typing import TypedDict, List, Tuple, Any
from shapely.geometry import shape  # type: ignore[import]
from pyproj import Transformer, CRS


# Convert GPS coordinates (lat/lon)
# into projected meters for accurate area calculations
transformer = Transformer.from_crs(
    "EPSG:4326",
    "EPSG:3857",
    always_xy=True
)

class GeoJSONPolygon(TypedDict):
    type: str
    coordinates: list


def geojson_to_acres(geojson: GeoJSONPolygon) -> float:
    """
    Convert GeoJSON polygon into acreage.
    """

    geom = shape(geojson)

    projected_coords = [
        transformer.transform(x, y)
        for x, y in geom.exterior.coords
    ]

    projected_geom = shape({
        "type": "Polygon",
        "coordinates": [projected_coords]
    })

    area_m2 = projected_geom.area

    acres = area_m2 / 4046.8564224

    return round(acres, 2)