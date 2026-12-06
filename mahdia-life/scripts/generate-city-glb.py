#!/usr/bin/env python3
"""Build a detailed, mobile-friendly Tunisian coastal medina house GLB."""
import argparse
from pathlib import Path
import trimesh
from trimesh.visual.material import PBRMaterial

p=argparse.ArgumentParser()
p.add_argument("--output",required=True)
out=Path(p.parse_args().output); out.parent.mkdir(parents=True,exist_ok=True)
scene=trimesh.Scene()
palette={
 "stucco":([226,215,190,255],.92,0),"cream":([244,233,211,255],.88,0),
 "stone":([177,153,121,255],.9,0),"blue":([35,79,108,255],.68,0),
 "glass":([43,83,103,235],.22,.12),"metal":([43,53,60,255],.4,.65),
 "wood":([104,69,43,255],.8,0),"terra":([158,80,53,255],.85,0),
 "green":([51,105,61,255],.9,0),"dark":([28,36,40,255],.8,0)
}
def mat(k):
 c,r,m=palette[k]
 return PBRMaterial(name=k,baseColorFactor=c,roughnessFactor=r,metallicFactor=m)
def box(n,pos,size,k):
 g=trimesh.creation.box(extents=size); g.apply_translation(pos)
 g.visual.material=mat(k); scene.add_geometry(g,node_name=n,geom_name=n)
def cyl(n,pos,r,h,k,sections=12):
 g=trimesh.creation.cylinder(radius=r,height=h,sections=sections)
 g.apply_transform(trimesh.transformations.rotation_matrix(1.57079632679,[1,0,0]))
 g.apply_translation(pos); g.visual.material=mat(k)
 scene.add_geometry(g,node_name=n,geom_name=n)
# Whitewashed 4.8 x 7 m house, ground + two upper levels.
box("stucco_shell",(0,3.35,0),(4.8,6.7,7),"stucco")
box("roof_slab",(0,6.78,0),(5,.2,7.2),"stone")
for x in (-2.39,2.39): box("roof_side_parapet",(x,7.12,0),(.22,.58,7),"cream")
for z in (-3.48,3.48): box("roof_front_back_parapet",(0,7.12,z),(5,.58,.22),"cream")
for y in (2.85,5.15,6.62): box("facade_cornice",(0,y,3.58),(4.96,.11,.18),"cream")
# Ground floor: recessed shop, glass panes, wood door and sign band.
box("shop_dark_recess",(0,1.05,3.52),(3.55,1.9,.06),"dark")
for x in (-.94,.94): box("shop_glass",(x,1.04,3.57),(1.54,1.68,.035),"glass")
box("shop_door",(0,1,3.62),(.42,1.8,.12),"wood")
box("shop_door_glass",(0,1.28,3.69),(.28,.9,.025),"glass")
for x in (-1.76,-.18,.18,1.76): box("shop_frame",(x,1.05,3.63),(.1,1.95,.12),"cream")
box("shop_sill",(0,.12,3.7),(3.8,.16,.36),"stone")
box("shop_sign",(0,2.17,3.64),(3.65,.42,.18),"blue")
# Two upper levels: recessed windows, blue shutters, stone sills and iron balconies.
for y in (3.9,5.95):
 for x in (-1.35,1.35):
  box("window_recess",(x,y,3.52),(.96,1.22,.07),"dark")
  box("window_glass",(x,y,3.57),(.62,.94,.035),"glass")
  for side in (-1,1):
   sx=x+side*.43
   box("blue_shutter",(sx,y,3.62),(.2,1.02,.1),"blue")
   for j in range(5): box("shutter_louver",(sx,y-.38+j*.19,3.68),(.19,.035,.025),"cream")
  box("window_lintel",(x,y+.66,3.64),(1.22,.13,.22),"cream")
  box("window_stone_sill",(x,y-.66,3.76),(1.28,.14,.42),"stone")
  box("balcony_slab",(x,y-.48,4.02),(1.52,.14,.72),"stone")
  box("balcony_top_rail",(x,y-.02,4.34),(1.48,.055,.055),"metal")
  for side in (-1,1): box("balcony_end_post",(x+side*.7,y-.25,4.34),(.055,.5,.055),"metal")
  for j in range(5): box("balcony_baluster",(x-.55+j*.275,y-.25,4.34),(.035,.43,.035),"metal")
  box("terracotta_planter",(x, y-1.03,4.12),(.58,.22,.3),"terra")
  for j in range(3): cyl("planter_plant",(x-.18+j*.18,y-.78,4.13),.045,.34,"green",7)
# Side-wall windows visible from oblique camera angles.
for z in (-1.8,1.5):
 box("side_window_recess",(2.425,4.4,z),(.06,1.12,1.05),"dark")
 box("side_window_glass",(2.47,4.4,z),(.035,.86,.74),"glass")
 box("side_window_sill",(2.53,3.78,z),(.22,.12,1.2),"stone")
# Rooftop water tank, solar collector and ventilation.
cyl("water_tank",(-1.35,7.38,-1.9),.48,.82,"stone",16)
cyl("water_tank_lid",(-1.35,7.82,-1.9),.5,.08,"cream",16)
box("solar_panel_frame",(1.25,7.22,-1.75),(1.35,.08,1.05),"metal")
box("solar_panel_glass",(1.25,7.29,-1.75),(1.22,.035,.92),"blue")
for j in range(4): box("solar_cell_divider",(.8+j*.3,7.315,-1.75),(.018,.012,.9),"cream")
cyl("roof_vent",(1.75,7.35,1.4),.12,.58,"metal",10)
# Shop awning and support rods.
box("terracotta_awning",(0,2.42,4.02),(3.82,.12,.78),"terra")
for x in (-1.82,1.82): cyl("awning_support",(x,1.95,4.15),.035,.95,"metal",8)
scene.metadata.update({"asset":"MAHDIA LIFE Medina House","units":"meters","front_axis":"+Z","architecture":"Tunisian Mediterranean coastal low-rise"})
scene.export(out,file_type="glb")
print(f"Generated {out}: {out.stat().st_size} bytes, {len(scene.geometry)} mesh parts")
