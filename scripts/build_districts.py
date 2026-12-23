"""Builds public/data/districts.geojson and state.geojson from the KGIS district shapefile (UTM 43N).
Shared-topology cleaning and simplification, so neighbours use identical edges.
Usage: python3 scripts/build_districts.py path/to/District.shp   (needs: npm install, pip install shapely)"""
import json, subprocess, sys
from shapely.geometry import shape
REN = {'Bengaluru (Urban)':'Bengaluru Urban','Bengaluru (Rural)':'Bengaluru North','Kalaburgi':'Kalaburagi','Kolara':'Kolar','Yadgir':'Yadgiri'}
D, S = 'public/data/districts.geojson', 'public/data/state.geojson'
subprocess.run(['npx','mapshaper',sys.argv[1],'-clean','gap-fill-area=1km2','-simplify','interval=60','keep-shapes','-clean',
  '-rename-fields','name=KGISDist_1','-filter-fields','name','-proj','wgs84',
  '-o',D,'format=geojson','precision=0.00001','-dissolve','-o',S,'format=geojson','precision=0.00001'], check=True)
fc = json.load(open(D))
for f in fc['features']:
    n = f['properties']['name']; g = shape(f['geometry'])
    c = max(getattr(g,'geoms',[g]), key=lambda x: x.area).representative_point()
    f['properties'] = {'name': REN.get(n,n), 'label': [round(c.x,4), round(c.y,4)]}
json.dump(fc, open(D,'w'), separators=(',',':'))
