# The Puyallup River, Told in LiDAR

**[Read the story →](https://jdoit0611.github.io/puyallup_rem/)**  ·  [Orting study](https://jdoit0611.github.io/puyallup_rem/orting.html)  ·  [Methods](https://jdoit0611.github.io/puyallup_rem/methods.html)  ·  [Sources](https://jdoit0611.github.io/puyallup_rem/sources.html)

![Relative elevation model of the lower Puyallup valley, from Orting to Commencement Bay](figures/valley_rem_web.png)


From Orting to Tacoma, the Puyallup valley floor is flat, farmed, built on and almost completely level with its rivers. This project uses airborne LiDAR to show just how level: every glowing pixel on the map above is ground that sits within a few meters of the nearest river channel.

The map is a **relative elevation model (REM)**. Instead of showing height above sea level, it shows height above the river. Hills and mountains disappear, and the shape of the floodplain jumps out, including old meander scars, abandoned channels, levees and the places where the river could go if it got the chance.

## What's in the story

The site is an interactive and scrollable story map built with [Quarto](https://quarto.org) and [Closeread](https://closeread.dev). It opens with a short welcome and guided tour, and the camera flies down the valley one stop at a time, with timed labels, map layers and animated diagrams along the way. A scrubber on the left jumps to any stop.

| Stop | What you see |
|---|---|
| **Reading the REM** | An animated cross-section showing what "height above the river" means |
| **Orting** | A town between the Puyallup and the braided Carbon, on ground laid down by a 500-year-old Mount Rainier mudflow |
| **Rivers that keep moving** | 2011 vs. 2020 LiDAR, with a diagram of how banks erode and gravel bars build |
| **How much is 1.1 million m³?** | The sediment the rivers moved in nine years, piled on a football field: taller than the Space Needle |
| **The middle valley** | Oxbow scars left behind as the river cut off its own bends, then a 1 m close-up and a diagram of how LiDAR sees through trees |
| **A river that changed direction** | An animation of the White River's old route north to Seattle and its 1906 switch south into the Puyallup |
| **Sumner** | The White River confluence |
| **Pacific** | The flattest, brightest ground on the map, almost all within 1–2 m of the river |
| **Fife** | The river ruler-straight between levees built from 1914 to 1924, with its old paths still visible beside it |
| **Commencement Bay** | The delta, the Port of Tacoma built on the old tideflats, and the delta front dropping from 6 m to 130 m deep |
| **What the data told us** | The key findings, and where the real danger is: ground below the river and the USGS lahar hazard zone |

### On a phone

Phones open their own version of the story automatically. It tells the same story with the same map, built for a small screen:

- **Landscape first.** Turned sideways, the card sits on the left and the map fills the right. Held upright, a short prompt suggests turning the phone, with a Skip button for anyone who prefers portrait (it only asks once). Portrait works too, with the card along the bottom.
- **Swipe** up or down to move between stops, or tap a dot in the stop strip to jump. Holding a finger on the strip and sliding magnifies the dots under it and names each stop, and letting go jumps there.
- Each stop has its own map view and label placement for the phone, and cards with more to read show a small animated swipe gesture.
- The welcome card and guided tour open on every visit, right after the turn-sideways prompt.
- The last stop ends with a slow drone-style flight over the LiDAR map. A pulsing beacon then points to the menu button and the Orting Study tab, and the ends of the Orting Study and Methods pages point on to the next page the same way (nav-beacon.js).
- A **Full version** link on the welcome card and the last card opens the desktop story instead. Tablets and computers always get the full version.

The site also has a **Methods** page that walks through how the maps were made in plain language, with diagrams and worked examples, and a **Sources** page listing every dataset and history source.

## Key findings (Orting study area)

- About **13 km²**, nearly half the study area, sits within **3 m** of the river. About **5.6 km²** is within **1 m** or lower.
- Southwest of Orting, the ground sits **below** the leveed Puyallup next to it, falling about 4 m from the channel toward the bluff.
- Between 2011 and 2020: **625,000 m³** of bank erosion and **517,000 m³** of deposition. The net change was small, so the rivers mostly reshuffled material rather than gaining or losing it. The Carbon below Orting was the most active reach.

## How it was made

The work runs as a series of Quarto notebooks, in Python and R:

| Notebook | What it does |
|---|---|
| `01_reach.qmd` | Pulls river centerlines from the USGS National Hydrography Dataset and builds the Orting study corridor |
| `02_get_lidar.qmd` | Streams 2020 Pierce County LiDAR ground points from USGS 3DEP with PDAL, one 1 km cell at a time |
| `03_dtm.qmd` | Builds a 1 m bare-earth terrain model with **lidR** (R) |
| `04_rem.qmd` | Samples the river every 25 m, interpolates a water surface across the valley and subtracts it to make the REM |
| `05_floodplain.qmd` | Measures how much land sits within 0–3 m of the river, and draws cross-sections |
| `06_change.qmd` | Compares 2011 and 2020 terrain, removes a 0.19 m survey offset measured on stable ground, ignores change under 0.23 m and totals erosion and deposition |
| `07_valley_rem.qmd` | Scales the REM up to the whole lower valley (24 × 28 km, 3 m cells), adds Commencement Bay bathymetry and renders the map |
| `08_orting_maps.qmd` | Builds the story's layers: the change overlay, the delta fan, the Port of Tacoma, Orting and Pacific city limits, the findings layers (ground below the river, delta front, USGS lahar zone) and a 1 m close-up of the oxbow scars |
| `index.qmd` | The scrolling story itself (the site's home page) |
| `phone.qmd` | The phone version of the story: the same stops, laid out for a phone screen |
| `orting.qmd` | The Orting Study page |
| `methods.qmd`, `sources.qmd` | The Methods and Sources pages |

**Tools:** Python (geopandas, rasterio, PDAL, SciPy, matplotlib, Pillow) · R (lidR, terra, sf, tmap) · Quarto + Closeread

## Data sources

- **2020 LiDAR:** Pierce County, via USGS 3DEP (Entwine point tiles), plus the USGS 1 m DEM
- **2021 LiDAR:** King County USGS 1 m DEM, for the north end of the valley
- **2011 terrain:** Pierce County DTM, from the WA DNR LiDAR Portal
- **Bathymetry:** NOAA Continuously Updated DEM (CUDEM), Commencement Bay
- **Regional terrain:** USGS 1/3 arc-second NED
- **Rivers:** USGS National Hydrography Dataset
- **Boundaries:** Pierce County Open GeoData (Port of Tacoma, city limits) and WSDOT city limits (Pacific)
- **Lahar hazard zone:** WA DNR Volcanic Hazards (Mount Rainier lahars, from USGS mapping)

The full list, with links and history sources, is on the [Sources page](https://jdoit0611.github.io/puyallup_rem/sources.html).

The raw and processed rasters total several gigabytes, so they aren't stored in this repo. Every notebook downloads what it needs, so the full project can be rebuilt from the sources above.

## Limitations

- LiDAR can't see through water, so change inside the wetted channel mixes bed change with water-level change. Those areas are left out of the volume totals.
- REM heights are measured against an interpolated water surface, so they're approximate, especially far from the channel.
- City and port boundaries are for display, not legal use.


## Rebuilding the site

```bash
quarto render
```

This builds the site into `docs/`, which GitHub Pages serves. To rebuild the figures, run notebooks 1–8 in order first.

`phone.qmd` is generated from `index.qmd`, so any change to the story's text or stops needs to be copied into the phone version too.

## Project documents

- [Final project proposal (PDF)](Project%20Proposal/Machtolff_Jordan_Final_Project_Proposal.pdf)

---

Made by Jordan Machtolff, for GIS 510 (Python & R).