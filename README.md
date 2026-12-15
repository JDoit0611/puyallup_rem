# The Puyallup River, Told in LiDAR

**[Read the story →](https://jdoit0611.github.io/puyallup_rem/)**  ·  [Orting study](https://jdoit0611.github.io/puyallup_rem/orting.html)  ·  [Methods](https://jdoit0611.github.io/puyallup_rem/methods.html)  ·  [Sources](https://jdoit0611.github.io/puyallup_rem/sources.html)

![Relative elevation model of the lower Puyallup valley, from Orting to Commencement Bay](figures/valley_rem_web.png)


From Orting to Tacoma, the Puyallup valley floor is flat, farmed, built on and almost completely level with its rivers. This project uses airborne LiDAR to show just how level: every glowing pixel on the map above is ground that sits within a few meters of the nearest river channel.

The map is a **relative elevation model (REM)**. Instead of showing height above sea level, it shows height above the river. Hills and mountains disappear, and the shape of the floodplain jumps out, including old meander scars, abandoned channels, levees and the places where the river could go if it got the chance.

## What's in the story

The site is an interactive and scrollable story map built with [Quarto](https://quarto.org) and [Closeread](https://closeread.dev). It opens with a short welcome and guided tour, and the camera flies down the valley one stop at a time, with timed labels, map layers and animated diagrams along the way. A scrubber on the left jumps to any stop.

| Stop | What you see |
|---|---|
| **Height Above The River** and **Reading The REM** | What the map shows, with an animated cross-section of "height above the river" |
| **Between Two Rivers** | Orting, between the Puyallup River and the braided Carbon River, on ground laid down by a Mount Rainier mudflow |
| **Rivers That Keep Moving** and **How Banks Move** | 2011 vs. 2020 LiDAR, with a diagram of how banks erode and gravel bars build |
| **How Much Is 1.1 Million m³?** | The sediment the rivers moved in nine years, piled on a football field: taller than the Space Needle |
| **Scars Of Old Channels** and **Seeing Through The Trees** | Oxbow scars left behind as the river cut off its own bends, then a 1m close-up and a diagram of how LiDAR sees through trees |
| **A River That Changed Direction** | An animation of the White River's old route north to Seattle and its 1906 switch south into the Puyallup River |
| **Where The White River Joins** and **How Much Water Is 97m³ A Second?** | The confluence at Sumner, and the combined flow measured in Olympic pools |
| **A Valley Level With Its River** | Pacific: the flattest, brightest ground on the map, almost all within 1–2m of the river |
| **A River In A Straight Line** | Fife: the river ruler-straight between levees built from 1914 to 1924, with its old paths still visible beside it |
| **Where The Sediment Goes** | The delta, the Port of Tacoma built on the old tideflats, and the delta front dropping from 6m to 130m deep |
| **What The Data Told Us** and **Where's The Danger?** | The key findings, and where the real danger is: ground below the river and the USGS lahar hazard zone |
| **Living On The River's Ground** and **How It Was Made** | A close-up fly-by video over the whole valley on a loop from Orting to the bay and back, with a short recap of how the maps were made |

On a computer, pop-ups can be hidden with the eye button (it turns red while they're hidden), the last two cards turn to a second page with one scroll, and hovering over the menu tabs magnifies them.

### On a phone

Phones open their own version of the story automatically. It tells the same story with the same map, built for a small screen:

- **Landscape first.** Turned sideways, the card sits on the left and the map fills the right. Held upright, a short prompt suggests turning the phone, with Skip and "Don't show me this again" buttons. Portrait works too, with the card along the bottom.
- **Swipe** up or down to move between stops, or tap a dot in the stop strip to jump. Holding a finger on the strip and sliding magnifies the dots under it and names each stop, and letting go jumps there.
- Each stop has its own map view and label placement for the phone, and cards with more to read show a small animated swipe gesture.
- The welcome card and guided tour open on every visit (unless "Don't show me this again" is pressed), right after the turn-sideways prompt.
- Map layers load only near the stops that use them, which keeps phone memory low.
- The last two stops play the same fly-by video, cut for a phone held sideways or upright. A pulsing beacon then points to the menu button and the Orting Study tab, and the ends of the Orting Study and Methods pages point on to the next page the same way (nav-beacon.js).
- A **Full version** link on the welcome card and the last card opens the desktop story instead. Tablets and computers always get the full version.

## The Orting Study page

A closer look at the Orting reach, where the Puyallup River and Carbon River meet:

- **Below The River:** a cross-section walk from the western bluff across the Puyallup River, showing ground that sits almost 4 m below the leveed river beside it, with a locator map and an animated levee drawing.
- **Where Did The Rivers Change?** A river change viewer with four tools on one strip of dots (arrows and arrow keys work too):
  1. **How Close Is The Floodplain:** height above the nearest river. Hover (or tap on a phone) to read the height, the town or community, and the coordinates.
  2. **Elevation Change:** 2011 to 2020 erosion (red) and deposition (blue) on a continuous scale, with an Erosion / Both / Deposition toggle and a Filter By Change slider.
  3. **The Ebb And Flow Of The Riverbanks:** a streamgraph of all 83 big patches of bank change, laid out by distance along each river from where they meet, with yellow stars on the 10 biggest.
  4. **Where The Banks Moved:** the same patches painted on the map, with a Biggest Changes list. Under the map, an Erosion / Both / Deposition toggle and a Filter By Change slider (by patch volume) filter the map and the list, and a totals bar shows the m³ washed away, built up and net change for what's showing. A River box (Puyallup / Both / Carbon) narrows everything to one River, and a Biggest Change Shown card names the largest patch left, with a Zoom To It button.
  
  The mouse wheel zooms, dragging pans, and the house button resets. On a phone, pinch to zoom and swipe sideways to change tools. Each tool opens with a gold lightbulb hint box, clicking (or tapping) an area or a band opens a details window, and every distance also shows feet or miles. It's one self-contained file (`files/bank/river_change_viewer.html`) shown in a frame on the page.
- **By River:** erosion and deposition split between the two rivers.
- **See A Bank Move:** a 2011/2020 before/after slider that covers the whole study area. Drag the gold box on the locator map (or the picture itself) to look anywhere, with the coordinates of the view shown under the map. It starts on a Carbon River bend, and works with pinch zoom on a phone.

The site also has a **Methods** page that walks through how the maps were made in plain language, with diagrams and worked examples, and a **Sources** page listing every dataset and history source.

## Key findings (Orting study area)

- About **13 km²**, nearly half the study area, sits within **3 m** of the river. About **5.6 km²** is within **1 m** or lower.
- Southwest of Orting, the ground sits **below** the leveed Puyallup next to it, falling about 4 m from the channel toward the bluff.
- Between 2011 and 2020: **625,000 m³** of bank erosion and **517,000 m³** of deposition. The net change was small, so the rivers mostly reshuffled material rather than gaining or losing it. The Carbon below Orting was the most active reach: both rivers lost about 310,000 m³, but the Carbon River did it along a shorter stretch (about 36,000 m³ per km vs about 25,000 m³ per km on the Puyallup River).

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
| `09_flyby.qmd` | Draws the valley map at full 3 m detail, flies a camera along a loop over it and renders the fly-by videos (and backup map tiles) for the last two stops |
| `index.qmd` | The scrolling story itself (the site's home page) |
| `phone.qmd` | The phone version of the story: the same stops, laid out for a phone screen (built by `phone_build/`, don't edit it by hand) |
| `phone_build/` | `make_phone.py` builds `phone.qmd` from `index.qmd`, adding the phone layout (`phone.css`) and phone behavior (`phone.js`: camera views, pop-up spots, the fly-by video) |
| `orting.qmd` | The Orting Study page |
| `files/bank/river_change_viewer.html` | The Orting Study river change viewer: one self-contained page (pictures inlined, no outside libraries) generated by Python from the 04–06 rasters at 3 m, shown in a frame that resizes to fit |
| `methods.qmd`, `sources.qmd` | The Methods and Sources pages |

**Tools:** Python (geopandas, rasterio, PDAL, SciPy, matplotlib, Pillow) · R (lidR, terra, sf, tmap) · ffmpeg (fly-by video) · Quarto + Closeread · JavaScript (canvas and SVG, for the story and the river change viewer)

## Data sources

- **2020 LiDAR:** Pierce County, via USGS 3DEP (Entwine point tiles), plus the USGS 1 m DEM
- **2021 LiDAR:** King County USGS 1 m DEM, for the north end of the valley
- **2011 terrain:** Pierce County DTM, from the WA DNR LiDAR Portal
- **Bathymetry:** NOAA Continuously Updated DEM (CUDEM), Commencement Bay
- **Regional terrain:** USGS 1/3 arc-second NED
- **Rivers:** USGS National Hydrography Dataset
- **Boundaries:** Pierce County Open GeoData (Port of Tacoma, city limits) and WSDOT city limits (Pacific)
- **Lahar hazard zone:** WA DNR Volcanic Hazards (Mount Rainier lahars, from USGS mapping)
- **Town and community names:** US Census Bureau TIGERweb places (river change viewer readout)

The full list, with links and history sources, is on the [Sources page](https://jdoit0611.github.io/puyallup_rem/sources.html).

The raw and processed rasters total several gigabytes, so they aren't stored in this repo. Every notebook downloads what it needs, so the full project can be rebuilt from the sources above.

## Limitations

- LiDAR can't see through water, so change inside the wetted channel mixes bed change with water-level change. Those areas are left out of the volume totals and the river change viewer.
- REM heights are measured against an interpolated water surface, so they're approximate, especially far from the channel.
- City and port boundaries are for display, not legal use.


## Rebuilding the site

```bash
quarto render
```

This builds the site into `docs/`, which GitHub Pages serves. To rebuild the figures, run notebooks 1–9 in order first. Notebook 9 needs ffmpeg (`pip install imageio-ffmpeg` is enough).

`phone.qmd` is generated from `index.qmd`, so after any change to the story, rebuild it before rendering:

```bash
python phone_build/make_phone.py index.qmd phone.qmd
```

## Project documents

- [Technical Reference Sheet (PDF)](files/reference_sheet.pdf): every step from raw laser points to the live site, plus a Technical Deep Dive (T1–T17, including the Orting Study river change viewer in T16 and a map-by-map recipe for every map on the site in T17)
- [Technical Definitions (PDF)](files/technical_definitions.pdf): every technical term used in the project, with a clickable index

The two PDFs are linked: every Step and T number in the definitions opens that section of the reference sheet, and every section and entry has a ↩ Back link to the other document.

---

Made by Jordan Machtolff, for GIS 510 (Python & R).