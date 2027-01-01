# The game table's pieces and boards

Modelled and rendered here (Blender as a Python module, Cycles on the CPU), then shrunk with a thin ink outline into
`src/art/table/*.webp`. Work in a folder outside the repo: the scripts write `f/` (the brush font) and `out/` there.

```
python3 -m venv v && v/bin/pip install bpy numpy scipy pillow fonttools brotli
A=<repo>/scripts/table-art
v/bin/python $A/font.py                                  # the brush font, from node_modules
v/bin/python $A/discs.py you,yunxi,...                   # the stones: man, crowned, straight on
v/bin/python $A/boards.py four|draughts|shogi3|shogi5|table
v/bin/python $A/qin.py                                   # the guqin of the duet (its strings are drawn by the scene)
v/bin/python $A/pieces.py koma|tile|vase|arrow|floor|frame|pagoda|lanterns
v/bin/python $A/crane.py ; v/bin/python $A/crane.py to=<repo>/src/art/table   # the paper crane, nine poses of its wings
v/bin/python $A/export.py                                # all of it into src/art/table
```

The stones and tiles are `jade` (`lib2.py`): light goes in and comes out, three tones of cloud, pale threads; gold only on a
crowned stone (asked for as “more like jade”).

Everyone else who plays draughts or four in a row has stones too (`FOUR`, `DRAUGHTS` in `export.py`).
A new maiden: her character and jade in `discs.py`, her name in `W` and her feathers in `C` (`export.py`).
The boards' frames are counted in squares, and the games' CSS and code hold the same numbers (`table.css`, `ShogiGame.tsx` `edge`),
as do the vase (`pieces.py` `vase`, `PitchGame.tsx`) and its ears.

`play.py` makes the minigames' pieces (`src/art/play`): `python play.py orb dial …` renders, `python play.py to=<repo>/src/art/play`
writes the WebPs. The seated Sovereign (`seated.webp`) is the snow robe's portrait cut out with isnet-anime (`seated.py`).

`gates.py` makes the ten realms' gates (`components/world/RealmGate.tsx`): `python gates.py door curtain stem0 stem1 stem2 leaves lotus0 lotus1 lotus2 crystal glass roller orrery0 orrery1 orrery2`,
then `python gates.py to=<repo>` writes `src/art/gates` (mist, frost, silk and the eclipse are painted by numbers alone in that step).

`book.py` makes the binding of every book (`python book.py`, then `python book.py to=<repo>` writes `src/art/books`).

`crown.py` makes the breakthrough's pieces, the layer dish, the Spirit Stone, the Samsara wheel and the app icon: `python crown.py plate core bead stone wheel bloom icon`
(`DRAFT=.4` in front for a quick look), then `python crown.py to=<repo>` (`icons=<repo>` for the icon alone). The ring is `wait.py`'s, so render that first.

`wait.py` makes the mark that turns while the game waits (`python wait.py`, then `python wait.py to=<repo>` writes `public/boot`). It turns on
the screen, so the ring is lit evenly from all round and its gloss lies still in a layer of its own.

`meridian.py` carves the meridians' jade figure. His body is MakeHuman's base mesh, released under CC0 1.0 (the `.pack` files of the npm package
`ara3d-data`, whose `assets/LICENSE.txt` says so): unpack it outside the repo and run `MH=<that>/package/assets python meridian.py figure`
(2 minutes; `DRAFT=.5 SPP=24` for a look). It writes `out/mer_figure.png` (900 × 1575 WebP q88 in `src/art/play/meridian.webp`) and
`out/layout.json` (to `src/data/cultivation/meridianLayout.json`): the two belong together.

`maps.py` makes the maps' pieces: `python maps.py ring0 ring1 ring2 ring3 ring4 plate plate_here plate_locked`, then `to=<repo>`; and
`python maps.py nights=<repo>` paints every map's night version from its day one.

`cauldron.py` carves the open cauldron (`src/art/play/cauldron.webp`): `python cauldron.py` renders it and prints where its mouth and
fire lie (copy them to `src/components/ui/Brew.tsx`), then `to=<repo>`. `DRAFT=.7 SPP=30` for a quick look.

`grounds.py` paints what lies behind every page and the stone the panels are cut from (numpy and Pillow alone, no Blender, half a
minute): `python grounds.py out=<repo>/src/art`, `only=day,night,marble` for some of them.

`garden.py` carves the Herb Terraces' beds (a curb for each level of the soil, the soil dry and watered, the laid stones), painted like everything that
stands in a scene by `inkwash.py` (`paint(src, dst, width)`; the cauldron, stations and the games' props use it too), so they sit with the painted plants (`scripts/garden-plants.py`). `slimframe.py` (no Blender) draws the fine frame of the
minigames and game tables.

`stations.py` carves the rest of the crafting scenes in the same materials (`cauldron.py`'s `kit`): the stove and wok, the forge, the
desk, the Tempering Chamber's bath, sand, ring of fire, ice, sky stone, drum and needle, the Archive's desk and the training post. `python stations.py <names>` renders
them and prints where their mouths and fires lie (`STATIONS` in `src/components/ui/Brew.tsx`; the tub shares the scene's 150 × 130
box), then `python stations.py to=<repo> [names]`; the bath, its sand and the ring are saved in a far and a near half.

`workshops.py` builds the room each craft stands in (`skills/CraftStage.tsx`) round that station: floor, walls and what hangs there, seen from as high as the station was, its model
standing there unseen so its shadow and its fire's light fall on the boards. `python workshops.py [alchemy cooking forge scribe]` renders each twice (fire lit, fire out; about 10 minutes for all four; `SEE=1` leaves the
station in), `python workshops.py to=<repo> [names]` draws them in ink (`brush`: contours along the real shapes, pale washes, mist, colour for what glows, like the regions' paintings behind the gathering) into `src/art/rooms` and prints how far each reaches from its station's middle (`ROOM`).
