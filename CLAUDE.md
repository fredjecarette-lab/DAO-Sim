# Sovereign of the Fated Dao: notes for Claude

A xianxia idle game: React 19 + TypeScript + Vite + Tailwind v4, shipped as an Android app with Capacitor.
The owner plays the APK on their phone; Gemini paints the art and writes some content.

## Checks (run all before a commit that touches code or data)
- `npx tsc --noEmit`
- `npm test` (engine tests, scripts/test-engine.ts)
- `npx tsx scripts/text-lint.ts`: house style (below)
- `npx vite build`
- Dev server: `npx tsx server.ts` (port 3000). Playwright and Chromium are preinstalled.
  The owner plays only in the Sleek interface (28 Dec 2026): check and screenshot every screen in it (`localStorage["fated-dao:ui"] = "sleek"`; the save
  does not carry it, so a loaded save opens in Classic). Classic must still work, but Sleek comes first.
- After touching the hunting scene (`HuntStage.tsx`), the hunt engine (`stepHunt`) or the Hunt panel: `npm run combat-check`
  (about 25 min; `ONLY=<words>` for one scenario). It runs the real engine and scene under a fast clock (grounds, guardians,
  groves, phone sleeps) and fails if a creature stands at 0, the scene walks while the game fights, or a kill shows no
  death (or a death has no kill). The scene reads the hunt through `game/huntView.ts`, as the lab does (`src/dev/CombatCheckLab.tsx`).

## Releases (read before merging or building)
- **Only `main` makes a real release.** Every push to `main` builds the APK and publishes it as the latest
  GitHub Release (`app-1.0.<run>`). A hand-run build on another branch becomes a pre-release marked
  TEST BUILD and never "latest". Pushes to other branches don't build (the repo is private: free Actions
  storage is 500 MB and minutes are 2,000 a month, under $0 budgets), so run the checks below locally.
- **Before releasing, make sure all finished work is on main.** In November 2026 a branch with 22 commits
  was released by hand and never merged, so the next releases from main looked like a big regression.
  Check for branches with unmerged commits (`git branch -r --no-merged origin/main`) and merge the ones the
  owner wants, by pull request.
- After a merge, confirm the release: its `target_commitish` must be the merge commit, and its APK size
  should be in line with the last one (about 1.9 GiB in December 2026, app-1.0.523; a much smaller APK
  means the art is missing). The build fills most of the runner's disk: if it fails with "No space left on device",
  free more in the workflow's "Make room" step (android.yml).
- **The APK must stay under 2 GiB** (GitHub's limit for a release file): over it, "Publish as a release" fails with
  HTTP 422 (app-1.0.523 at 2061 MiB). `du -sb dist` after `npx vite build` is about the APK's size; check it after
  an art batch (2048.5 MiB late on 27 Dec 2026; the APK comes out about 7 MiB under it (app-1.0.592: 2041 MiB from 2048.2), and app-1.0.603: 2044 MiB from 2050.8; 2047.6 on 31 Dec, so about 6 MiB are left: make room before the next art batch; 2053.4 late on 31 Dec with the undertakings and visits: text packs to a third, so the APK is reckoned at 2043 MiB; app-1.0.610: 2017.5; 2046.7 on 1 Jan 2027 with the second round of seats, so the APK is reckoned at about 2038: make room before another batch; build into `dist` itself, another --outDir leaves out the 108 MiB of `src/assets`). The build
  already skips copies that barely shrink a picture, drops the `.woff` fonts and saves the folders that arrived heavier
  than the rest (`HEAVY_ART` in vite.config.ts: books, hero, unwrittennights, and eight more since 30 Dec) at q90 in the bundle only;
  the other originals are phone-sized and near WebP q90, so more room means a real choice. Since 31 Dec
  2026 the bundle carries the icon folders (`ICON_ART`: items, gear, trophies, keepsakes, cubs, seals…) at 640 px, never drawn over 162 px
  tall: a view that shows one larger must take its folder off that list. That made room for the undertakings (sizes in the release notes above
  are from before it). The release has 30 minutes in all and the picture step takes about 14 of them: keep an eye on both.
- Saves must keep loading: `normalizeState` spreads old saves, so new fields stay optional.

## Art
- Gemini doesn't read the repo. It works from zips we send (brief + reference files) and sends zips back.
  There is **no repo size budget**: keep pictures at full quality.
- Drop-in art: `src/art/gemini/<category>/<id>.webp`, looked up with `artFor(category, id)`
  (src/data/artRegistry.ts); no code needed to wire it.
- **A zip from Gemini:** `npm run art-intake -- <zip>` (add `--dry` to check first). It places each picture,
  flags names the game doesn't know (with the closest real id), and writes a review sheet to
  `art-review/<zip>.html/.png` for the owner. It also clears white background left inside cut-outs (under an arm,
  inside a rope loop: white patches in dark mode) with `scripts/cutout-gaps.py`; painted white that looks like a gap
  goes in its EXCLUDE list. Run it once per picture (a second run can eat painted white beside a cleared gap).
  Then `scripts/cutout-clean.py` (needs `pip install "rembg[cpu]"`; the isnet model, 170 MB, downloads on first use) asks a
  background-removal model which pixels are the subject. It clears cream paper the colour-only cutters left inside
  loops (between a pendant's strands, inside a ring or belt, between ribbons) and page scraps at the border, and
  unmixes the edge from the paper. Painted white the model calls subject stays; paper-filled smoke that is the
  subject goes in its EXCLUDE list. Judge on the light page: paper vanishes there, painted white keeps its outline.
  A picture Gemini saved small and stretched up reads blurry on the phone: `python3 scripts/soft-art.py [categories]` (default
  walkintimate) lists those under 600 px of real detail in `src/data/softArt.ts`; `artFor` treats them as unpainted (the
  place falls back, the briefs ask again) until a redraw lands and the script is re-run.
  A cut that ate painted white (the bamboo panda's face, Dec 2026): `--restore` gives the alpha back, in the colours
  of the picture's last paper-background version in git; add `--hull` for a round vignette. `npm run art-coverage` lists what's still missing
  (`-- --missing` for the ids). A test fails if any picture's id no longer exists in the data.
- Other pictures (portraits, illustrations) live in `src/assets/images`; `npm run optimize-images` converts
  JPG/PNG to WebP at quality 90 without shrinking.
  The build also writes a small copy of each (`images/s/`, shortest side 256 px) for places that draw a picture tiny
  (sect map medals, strolling companions): use `smallArt(url)` (src/utils/smallArt.ts) there; originals stay full size.
  Drop-in icon art (items, gear, skills, outfits, creatures, techniques, spots, blessings, roots) also gets a 192 px
  copy at build time: `artFor(category, id, true)` where a picture is drawn at 64 px or less (ItemIcon, ArtSeal do this);
  decoding the 1024 px originals for icons made scrolling stutter on the phone.
  Region paintings, figures, props, cities and domains also get a 1080 px copy: `artFor(category, id, "mid")` wherever
  one is drawn inside a page (a scene, a banner, a tile, a portrait in a list); only full-screen paintings use the
  original (a 1920 px painting in a 64 px banner was re-decoded on every scroll back). `Portrait` uses `smallArt`.
  The story paintings (books, tales, talks, bond scenes, dreams, nights, weddings, chapters, looks…) also get a tile copy
  (432 px short side): `thumbFor(originalUrl)` (artRegistry.ts) wherever one is drawn as a small tile (the Gallery);
  the lightbox and the books keep the originals (`tileFor(anyUrl)` takes a mid URL too: the roster's portrait grid). Figures get the same tile copy: `artFor("figures/…", id, "tile")` where one
  stands about 130 px tall (the hunting scene, the work scenes); cards that show a pose large keep "mid".
- Briefs for Gemini: `docs/GEMINI_BRIEF*.md`, `docs/gemini-content/` (e.g. WARDROBE_BRIEF.md). `PLACES_BRIEF.md`
  (the 14 regions = hunting grounds + creatures, secret realms, domains, cities, spots; gathering spots
  lie in the regions, `src/data/regions.ts`) is generated from the
  data by `npx tsx scripts/places-brief.ts`; re-run it after an art batch so it lists only what's still missing.
  A painted webp/png wins over an SVG sketch with the same id (`artRegistry.ts`). Item icons still missing (dishes, tools, materials, talismans, pills; an item that only borrows an older picture
  shared by several counts as missing): `docs/gemini-content/ITEMS_BRIEF.md`, from `npx tsx scripts/items-brief.ts --zip <out>`.
  Gathering moments' event paintings (one per region, `moments/<zone id>`; until one exists the moment shows the region
  painting with the companion's cut-out): `MOMENTS_BRIEF.md`, from `npx tsx scripts/moments-brief.ts --zip <out>`.
  Skilling outfits (four pieces per craft, `outfits/<skill>_<piece>`, cut out; until one exists a seal stands in):
  `OUTFITS_BRIEF.md`, from `npx tsx scripts/outfits-brief.ts`.
  Painted props for the gathering and crafting scenes (the rock, tree, herb patch, snare; cauldron, stove, forge, desk;
  `props/gather/<item id>`, `props/craft/<station>`, cut out; until one exists the scene keeps its drawing): `PROPS_BRIEF.md`,
  from `npx tsx scripts/props-brief.ts --zip <out>`.
  Court patronage paintings (`ventures/<companion id>`, 16:9: panel header "mid", ledger row small, funding scene full;
  `ventures/trouble_<type>`, one per kind of trouble, shared by every venture; the troubles no shared picture fits,
  `TROUBLE_OWN_PAINTING` in ventureArtFocus.ts, use `ventures/trouble_<companion id>`, else her venture painting): `VENTURES_BRIEF.md`, from
  `npx tsx scripts/ventures-brief.ts --zip <out>`.
  Throne Audience art (`throne/hall`, `throne/seal_rite` 16:9 "mid"; `seals/<office>` cut-out squares, small;
  `petitioners/<figure>` cut-out full figures, "mid"; `audience/<petition id>` 16:9 for a case of its own, else the
  region's painting): `THRONE_BRIEF.md`, from `npx tsx scripts/throne-brief.ts --zip <out>`.
  The Sons of Destiny (`invaders/<realm id>`, cut-out figures facing left, "mid" in the realm duel) and blessings still
  missing: `INVADERS_BRIEF.md`, from `npx tsx scripts/invaders-brief.ts --zip <out>`. The guardian cubs (`cubs/<zone id>`, cut-out squares, Character › Pets and the Collection Log): `CUBS_BRIEF.md`,
  from `npx tsx scripts/cubs-brief.ts --zip <out>`. Icons that stood as seals, drawn with `ArtSeal` (picture if any, else the seal):
  the Dao Tree (`dao/branch_<key>`, `dao/<node or keystone id>`), `pastimes/<id>`, `tribulations/<type>`, `trails/<tier>`,
  `encounters/<kind>`: `ICONS_BRIEF.md`, from `npx tsx scripts/icons-brief.ts --zip <out>`. The keepsakes and heirlooms (`gear/recipe/keepsake_<tale|court>_<companion id>`, `gear/recipe/heirloom_<chapter id>`;
  `game/gearArt.ts` picks the picture, a stand-in of the same kind until painted; draw gear with `gearArtKey(g)`, not `g.recipeId`):
  `KEEPSAKE_GEAR_BRIEF.md`, from `npx tsx scripts/keepsakes-gear-brief.ts --zip <out>`. The Fated Relics (`gear/recipe/relic_<realm id>`, the
  Son of Destiny's legendary from a realm's first conquest): `RELICS_BRIEF.md`, from `npx tsx scripts/relics-brief.ts --zip <out>`.
  The Sworn paintings (`sworn/<companion id>`, 9:16 full screen, the Sworn ceremony after a realm sovereign's third
  court stage; until painted it shows `tale/<id>_court3`): `SWORN_BRIEF.md`, from `npx tsx scripts/sworn-brief.ts --zip <out>`.
  The campaign paintings (`campaign/<realm id>_<1|2|3>`, 9:16 full screen, originals: the backdrop of each stage's
  windows in `world/CampaignScene.tsx`; until painted, the realm's painting): `CAMPAIGN_BRIEF.md`, from
  `npx tsx scripts/campaign-brief.ts --zip <out>`.
  The sect halls' later looks (`halls/<hall id>_3` at Lv.7, `_4` at Lv.10, 16:9 "mid"; written in `src/data/hallAscent.ts`;
  until painted, the grand painting in a warmer light; a hall reaching a new look plays a moment, `game/hallStages.ts`):
  `HALLS_BRIEF.md`, from `npx tsx scripts/halls-brief.ts --zip <out>`.
  The Ascent (Cultivate › Path › Ascent, `cultivation/AscentPage.tsx`; lore in `data/cultivation/ascent.ts`): the header
  `ascent/summit` (16:9 "mid") and an emblem per realm `ascent/<realm id>` (square, cropped round, small): `ASCENT_BRIEF.md`,
  from `npx tsx scripts/ascent-brief.ts`.
  The seasons (`game/seasons.ts`, one real week each; words in `data/seasons/<companion id>.ts`; UI `components/seasons/`):
  the Abode in each season `seasons/<season>` (16:9 "mid"), the Lantern Festival `lantern/<companion id>` (16:9, full screen)
  and its keepsake `keepsakes/lantern_<id>` (cut-out), two outfits a season `looks/<id>_<winter2|spring|spring2|summer2|autumn|autumn2>`
  (worn only in their season; `LOOK_WORN` in companionWardrobe.ts) and two boudoir sets a season `boudoir/<id>_<season>_<1|2>`
  (women, painted like the realm-night paintings; her Season's Eve plays over them): `SEASONS_BRIEF.md`, from
  `npx tsx scripts/seasons-brief.ts --zip <out>`.
  Summer's weather is a sun at one point (`SeasonWeather`'s `sun`, set over a painting's own light) with a baked burst of rays
  (`seasons/sunrays.webp`, painted by `scripts/sunrays.py`), turned and faded only.
  Extra or broken limbs: every figure picture was checked on 28 Dec 2026; 15 were painted out here, 22 were redrawn by Gemini
  (all placed the same day; `REDRAWS_LIMBS_BRIEF.md`, a dated one-off).
  The Forge's Refinery (Forge › Refine, `components/forge/RefinePanel.tsx`; rules `game/refinery.ts`): the anvil's painting
  `refinery/bench` (16:9 "mid") and its arts' icons `refine/<art>` (cut-out squares, `ArtSeal`): `REFINE_BRIEF.md`, from
  `npx tsx scripts/refine-brief.ts --zip <out>`.
  The realm maidens' halls (`components/world/RealmHall.tsx`, her realm entered from the map is this scene, with its outpost, trader and people as rooms; rules
  `game/realmHall.ts`: favour, notes, topics, strolls, regalia; words in `src/data/realmHalls/<realm>.ts`): rooms
  `realmhall/<realm>_<hall|throne|chamber|treasury|market>` (9:16, originals as backdrops, "mid" on doors), places
  `realmplaces/<realm>_<place>` (16:9), regalia icons `gear/recipe/regalia_<realm>_<slot>` (one picture for all three
  ranks; recipes in `data/martial/regalia.ts`), her portraits found in her realm `realmportraits/<companion id>_<place|regalia|secret>`
  (4:5, `hallPortraits` in realmHall.ts; a wall in Her Chambers, the walk's moment, the Gallery's "Her realm"), and her three nights
  in her chambers (`src/data/realmNights/<companion id>.ts`, robe/silk/couture at sworn/pact/wed after the first night; paintings
  `realmnights/<companion id>_<set>_<front|back>`, 3:4, originals full screen): `REALM_HALLS_BRIEF.md`, from `npx tsx scripts/realm-halls-brief.ts --zip <out>`.
  The Spirit Walk's roads (`src/game/walkEngine.ts`): each region's own walk strip (`walk/<zone>_<sky|far|mid|near|fore>`,
  same sizes as the common strip, seamless; per layer, the common one stands in; without a region sky the region painting
  fades in behind the hills), `together/<companion id>` (4:5, li together), `roadgifts/<companion id>` (cut-out icon, the
  1,000-li gift), `roads/<zone>_1/_2` and `steles/<zone>_0/_1` (16:9): `WALK_BRIEF.md`, from `npx tsx scripts/walk-brief.ts --zip <out>`.
  Each companion's eight walk stories (`src/data/walkTidbits`) take a painting each (`walkstories/<story id>`, 16:9, "mid";
  until painted, the outfit the story names): `WALK_STORIES_BRIEF.md`, from `npx tsx scripts/walk-stories-brief.ts --zip <out>`.
  The Walk's intimate moments that shared a boudoir portrait get her own (`walkintimate/<id>_<moment>`, 4:5, women; slots
  `WALK_INTIMATE_THEMES` in companionWardrobe.ts). **All of the Walk in one names-only brief** (Gemini holds the references):
  `WALK_FULL_BRIEF.md`, from `npx tsx scripts/walk-full-brief.ts`; it tells Gemini to show the lingerie and skin (an earlier
  batch came back covered up) and gives each woman five different sets.
  Briefs that ask for an intimate picture print `GROWN_RULE` (scripts/grown-rule.ts): Yao Ling and Su Tang must read as grown
  women. In Dec 2026 their pictures that drew them girlish in lingerie or in bed were removed (the slots fall back as unpainted;
  ladder pose 4 is now an adult boudoir portrait). An intimate painting that draws any woman childlike is never placed.
  Their redraws (all 47 placed 27 Dec 2026, after three rounds: some came back girlish again, two with limbs that did not add up) were asked in one brief with a model sheet (face, proportions, height, hair, bearing) and scene lines reworded to
  drop girlish cues (frills, bows, oversized robes, "innocent"): `GROWN_REDRAWS_BRIEF.md`, a dated one-off. Write a new
  intimate prompt in the same adult register.
  **Their new look (owner, 29 Dec 2026: mid twenties)**: 203 pictures replaced in two rounds, nothing left in the old look but
  `books/sutang_1` (Su Tang at ten; it stays). Su Tang: long black hair down, half pinned, peach blossoms, jade tassels. Yao Ling: long
  wavy dark green hair, white lotuses and pearls, leaf tattoos. Looped hair buns are the old look: don't place one again.
  `NEW_LOOK_BRIEF.md` was the second round's brief (a dated one-off): asked to keep the folders, Gemini sent all 58 back under the right names;
  the first round came flat (`sutang_1__dup2`) and had to be matched by size and by eye. Compare a redraw's style too: painted ones came back inked.
  Companions in full (names only, Gemini holds their art): court tales (`tale/<id>_court1..3`), a CG for every talk
  (`talks/<id>_t01..t10`, `_life01..10`), outfits (`looks/<id>_<outfit>`, rotated with her everyday poses), boudoir
  portraits (`boudoir/<id>_<theme>`, with her lingerie after her first night) and nights (`nights/<id>_<theme>`, 4:5, fill
  the talk when it draws the curtain); slots in `src/data/companionWardrobe.ts`: `COMPANION_ART_BRIEF.md`, from
  `npx tsx scripts/companion-art-brief.ts`. The same brief lists the work poses (`src/data/workPoses.ts`): the
  Sovereign's breather and yield stances per craft (`figures/gather/<skill>_rest`, `_yield`) and each companion's two
  poses at their own craft (`figures/work/<id>_1`, `_2`; until painted they stand in their fighting figure).
  Paintings for the books alone (`src/data/bookArt`, 9:16 full screen, originals): `books/<companion id>_<n>` (3 per book,
  4 for a realm maiden; each closes a part of her book), `books/chronicle_<id>` (after a Chronicle scene), and the themed
  books' faint painted pages `bookpages/<book>`, `_dark` ("mid"): `BOOKS_BRIEF.md`, from `npx tsx scripts/books-brief.ts --zip <out>` (`--except <an earlier BOOKS_BRIEF.md>` zips only what
  that brief didn't ask for). A plate's `after` ties it to a moment (frontispiece, tale/bond/court/dream chapter, first kiss,
  each night, wedding); `kind: "intimate"` plates follow her kisses and nights.
  The Unwritten (each companion's four-step turn from the Script's part to the Sovereign's side, `game/unwritten.ts`; words in
  `src/data/unwritten/`; UI `companions/UnwrittenPanel.tsx`, on their Story tab or a maiden's Throne Room): `unwritten/<id>_3`
  (Choosing) and `unwritten/<id>` (Unwritten), 3:4: `UNWRITTEN_BRIEF.md`, from `npx tsx scripts/unwritten-brief.ts --zip <out>`.
  Each woman outside the thrones then has her Unwritten night (her thread violet + your first night; words in
  `src/data/unwrittenNights/`, rules `game/unwrittenNights.ts`, card on her page's Stats tab, played by
  `companions/NightScene.tsx`, shared with the realm maidens' nights): two oil paintings `unwrittennights/<id>_front|back`
  (Gemini's "companions-boudoir-oil-v3" series, the realm maidens' oil style; mostly 3:4, a 4:3 one is shown whole).
  The oil paintings are the exclusive ones (`isOilArt` in artRegistry.ts: realmnights, unwrittennights, concord, couples; the more
  lifelike series, not the outlined seasons' boudoir sets): the Archive foils their tiles like a holo card (`HoloFoil` in ui,
  `.holo-foil`; it rests off screen). Keep it faint (owner, Dec 2026: “very subtle”, it must not spoil the painting).
  The pairs (`game/couples.ts`: two companions with a pair arc or a shared night, 39 of them) take an oil painting of the two,
  `couples/<idA>_<idB>` (ids in alphabetical order: `coupleKey`; more as `_2`, `_3`; 4:3, 2048 × 1536 like the Concord's duos):
  it heads their woven story (`companions/PairArcsPanel.tsx`, "mid"; the Concord's painting of the two until then, `CONCORD_PAIRS`)
  and joins the Gallery's Entwined kind once their arc is woven or their night has happened; unpainted, nothing shows.
  `COUPLES_BRIEF.md`, from `npx tsx scripts/couples-brief.ts --zip <out>` (how each pair is dressed and what it shows is the
  script's `SHOW`: lovers, the series' lingerie look, evening silk, robes, family, or dressed for any pair with a man; a new pair
  needs a line there; `RETRY` says what a second try must mind). Every figure must read as a grown adult: a painting that
  draws one girlish or childlike is not placed. About 0.5 MiB a painting plus its "mid" copy: check the APK's 2 GiB limit before a batch of them lands.
  The Chronicle's annals of the reign (conquests, rulings, arrivals, offices, weddings, breakthroughs) are recorded by
  `src/game/reign.ts` and worded in `src/data/chronicleBook/annals*.ts`.
  Pictures saved smaller than the phone shows them (boudoir portraits in `src/assets/images` under 700 px, bond and shared
  scenes at 900 × 502, creatures under 512 px): `SHARPER_BRIEF.md`, from `npx tsx scripts/sharper-brief.ts --zip <out>` (a
  repaint of the same picture at full size; a returned `lingerie/<file>` replaces the same name in `src/assets/images`;
  a redraw that came back changed gets a line in the script's `RETRY`, which the brief prints as what to mind next time).
  **Everything still missing in one zip**
  (each brief in its own numbered folder with references, plus a master FULL_BRIEF.md): `npx tsx scripts/full-brief.ts <out.zip>`.

## Writing (text-lint enforces most of it)
- British spelling (colour, honour, armour), curly quotes (“ ” ‘ ’), no em dashes.
- Use `{name}`, `{surname}`, `{fullName}` for the player, never a hard-coded name in companion text.
- The player is Mo Xuanye; story canon is in `docs/STORY_BIBLE.md`.
- In-world wording in the UI: no menu-speak like "Your turn", "Scene complete", "Req Trust 40", "Quest Ch. II"
  (text-lint's game-lingo check flags them). But quick checks stay compact: requirements, locks, perks and progress
  read at a glance ("First kiss · 5♥ · Trust 38 · Tale II", "Needs Forge Lv.3", "Lv.", "XP", "+15%"); keep prose for
  story and flavour. A companion's personal quest is "her/his tale" ("Tale II").
- UI chrome stays short (the owner finds prose in UI clutter): headers and titles 1-3 words ("Their craft", not
  "Herb Foraging is theirs"); no subtitle that only explains what the screen is; no explainer paragraphs (a compact
  " · " fact line at most; the guide holds the explanations); empty states one short line; prefer dots, seals, bars
  and counts to sentences. Prose is for story, dialogue and lore.
- Women companions have Affection, men Brotherhood; check `companion.gender` in shared UI text.

## Where things are
- State: `GameState` in `src/types/game.ts`; app shell and actions: `src/App.tsx`.
- Systems: `src/game/` (bounties, bond ladder, inner circle, expeditions, …); content in `src/data/`.
- Throne Audience (offices, daily audience, region Order): `src/game/throne.ts` + `throneBonus.ts`, data in
  `src/data/throne/` (petitions written in `petitionsA.ts`/`petitionsB.ts`), UI `sect/ThroneHall.tsx` + `AudienceScene.tsx`.
- Companions come to you (`game/callings.ts`, words `data/callings/`, `CallingCard`), threats under your shadow settled by
  combat level (`game/shadow.ts`, `data/shadow/`, `shadow/ShadowCard.tsx`) and the world's two tellings of your deeds, read
  from the Chronicle's annals (`game/rumours.ts`, `data/rumours/`, `rumours/WordOfYou.tsx`); their cards share `MomentHero`
  (painted header with motes, `companions/moments.css`).
- The hunt's standing choices (`game/huntFocus.ts`, on each ground's card in `world/HuntingGrounds.tsx`): a focus per ground
  (even, spoils, training, trophies: each gives up some of the rest; `stepHunt` reads it) and the week's hunt (each open
  ground asks 300 kills made a certain way; counted and paid in `stepHunt`, no claim). Groves take neither.
- The Walk is steered (owner, Dec 2026: collecting a companion's scenes was a chore): `walkScenes` (data/walkMoments.ts) counts what
  is seen and left with them, `GameState.walkMood` puts one kind first while it has unseen scenes, a fork (`data/walkForks.ts`)
  lets you pick the next scene by a hint, and moments that come away (or behind the one in view on Auto) go to `walkTales`,
  read when you like; the queue holds only a road's stages and the li together. A new kind of scene joins `walkScenes`.
  The list shows Romance and Intimate apart (`WalkScene.intimate`): sorted by the story, not the clothes; one mood asks for both.
  Each Romance scene shows one of her outfit paintings (`look` in walkMoments.ts, a test asks for it; owner, 31 Dec 2026): a new shared scene names one, or a seal stands in the list.
- Training Grounds drills (`game/training.ts`): an order of rounds (amount picker, up to 12 h), for one companion or the
  whole sect (each round to the lowest), giving battle experience on the hunt's levels (`combatXp`, to Lv.99); it runs
  while away and a stop gives back the rounds not run. Never a flat level. Venture troubles (`game/patronage.ts`
  `stepTroubles`) come one at a time, `troubleGapHours` after the last answer (owner, Dec 2026: fifteen in a row);
  a trouble waiting its turn does not hold its venture's next round.
- Halls work by standing orders, not taps (owner, Dec 2026: “I can't keep selecting … every couple of minutes”). The
  Archive's studies (`game/study.ts`): an order of rounds at the one desk, stop gives back the rest; Dao Insight has a
  daily measure (`insightMeasure`: 3, 8, 13, 20 … 80 at Lv.10), mastery goes to the next technique not yet mastered, manuals give more the higher
  the craft. The Shadow Hall (`game/shadowNet.ts`): informants post themselves in the reachable regions with the lowest
  Order (+4 a day to 80, away too), a threat waits 2 h longer per level and from Lv.3 a foe that would flee is sent off
  for you at expiry, sought rumours have a daily count. The Inner Pavilion from Lv.5 (`game/pavilion.ts`): its burners make Lotus
  Incense day by day and a companion's next talk comes sooner (10 h, half an hour less a level, to 6 h); the owner's court
  was already at 100 Affection and Trust, so a hall perk that only adds bond is worth nothing to them. Smelting, breaking
  down and fusing give Forging XP (`gearSmelt.ts` `smeltXpFor`, `fuseXp`). A new hall feature follows the same rule: set once, runs away.
- Hall masters: `HALL_WORK` (data/sectBuildings.ts) is what each speeds in their own hall (`hallWorkMult`, to +45%, shown first); their
  Qi is summed under one cap that a late court passes three times over, so give a new hall's master something of its own, never only Qi.
- Builder crews (`game/buildQueue.ts`: `CREW_COSTS`, `builderCrews`): one, and two more for Spirit Stones, for good; several `build` jobs can
  run at once, so use `buildJobs`/`underWork`/`freeCrews`, never `getJob(state, "build")`. Crafting stations take a standing order
  (`game/standingCraft.ts`, `skills/StandingOrder.tsx`): one recipe, an hour at a time, to a stock mark, away too.
- The main story never asks more of a goal you reach and keep (realm, layer, acupoints, levels, halls: `REACHED_GOALS`, storyQuests.ts) than
  its written target: `more` on them pushed the owner a realm a chapter (Dec 2026). `more` is for small deeds only. Ahead of the chapter's realm,
  scenes rest 10 minutes, not an hour (`storyCatchingUp`).
- Realms: 18. The story ends at Eternal Dao Monarch (13); the Beyond stage (14-17, owner, Dec 2026: “I was going through those
  ranks fast”) opens with the ending (`game/breakthroughHold.ts`), two to three weeks a realm on the owner's save. Each has its
  Heart Demon, a method, an annal and a law of your own (`data/cultivation/laws.ts`, card `cultivation/LawsCard.tsx`: one of three,
  first free). Their emblems and method icons (`ascent/<id>`, `techniques/<id>`): `BEYOND_BRIEF.md`, from
  `npx tsx scripts/beyond-brief.ts --zip <out>` (all eight placed 28 Dec 2026: `npm run art-coverage` then had nothing missing). A new realm goes on top, never in between (saves and the story keep realms by index).
- Breakthrough odds: `game/breakthroughOdds.ts` (the roll, the screen and the tests read it). A late court's standing bonuses alone were 163% against
  the 95% cap, so past Half-Step Immortal each realm asks 18 points more (`lateDropPerRealm`, never under `lateFloor` 35; owner, 28 Dec 2026): on their save the last
  story realms stay safe, then 97, 75, 53, 35 before pills (+50 at most) and strikes. Check a new breakthrough bonus with `lateSim.ts <save> cult`.
- Late multipliers (a full court, domains, ranks) lift idle Qi alone. Two rules keep the rest from falling behind: a meditation (and a
  stride on the Walk, which reads `tapQi`) is never under `meditateIdleSec` of idle Qi times what speeds meditation (about a second on the
  owner's save), and every art
  draws on the court's Affection (`TechniqueDef.courtQi`, else `COURT_QI` 0.0008; Taiyi 0.004): without it a full court left the others 80 to 94%
  behind. An art of your own realm now reaches about 70% of Taiyi, those of the last story realms pass it, and the four past the Script beat them all. A new source of Qi is
  reckoned from `qiPerSec`, never from `baseGain`; a new art is checked against Taiyi with every heart at 100 (a test does it).
- Nothing a late save does may pay nothing (audit, 28 Dec 2026). A bond gain goes through `withBond` (`game/bond.ts`: what is past 100
  becomes battle experience, 100 a point; `bondLine` words what was really given), never `Math.min(100, …)` by hand. Stones written small
  (rumours, rulings, petitions, patrols) go through `scaleReward` (`game/walkRewards.ts`) or `incomeStones` (`game/incomeStones.ts`), at the payout and in its label alike.
  A companion's experience is read with `xpOf`, never `combatXp` alone (a guided level comes without any); no flat levels without a cap.
- Time away: `stepAwayWork` (`game/engine.ts`) walks it half an hour at a time when a standing order or a queued hall waits for materials, so
  they start when the materials come in. A standing order leaves the next queued hall its materials (`standingRests` “hall”).
- A raised story goal of a lifetime count is told from where the scene began (“Brew 3 more pills · 0/3”: `from`, storyQuests.ts).
- A companion's heart (`corruption`, −100 Light … +100 Shadow; the saved key stays; “Corrupt” meant nothing to the owner, Dec 2026):
  `data/heart.ts` (Light: their hall gives more; Shadow: more Power in the party), guided by a path set once
  (`game/heartPath.ts`, `GameState.heartPath`), shown in `companions/HeartPanel.tsx`. In the UI say Light and Shadow, never Corruption.
- The game table (owner, Dec 2026: “make them feel like humans, like checking in with your girl”): `game/gameTable.ts` (rounds,
  check-ins, what they remember, asks, wishes, dress, peeks; `GameState.tables`), rules and opponents `game/tableGames/`, words
  `data/tables/` (a file per maiden; `lightA..D` for the others), scene `components/table/` (opened with
  `openGameTable(id)`, utils/gameTableOpen.ts). Nothing is lost by losing, play is unlimited, five rounds a day pay. The peek is an
  option after a win at the late-night table, never a slow uncovering (owner). A new companion needs a file or entry in `data/tables`.
  Figures are existing portraits cut out by masks alone (`src/art/cutouts/<file name>.webp`, a few KB, framed by the face in
  `data/cutouts.json`): run `python3 scripts/cutouts.py` for a new or redrawn portrait (without a mask it shows in a soft oval).
  Backdrops are the realm's hall and the Abode in season: chamber and throne paintings already hold the characters.
  The realm maidens painted for the table (`tablefigures/<id>_<day1|day2|night1|night2>`, oil series; `table/SeatedFigure.tsx`): she leans on the
  rim, hands, sleeves and hair over it, on the left with her words beside her; the figure lives in the table, moves about its edge, and never
  sizes what sizes it (a loop). A chosen dress always first (`seatAtTable`). Gemini sends them on flat grey: cut with
  `python3 scripts/table-figures.py <folder> <lbpcascade_animeface.xml>` (writes the pictures and `data/tableFigures.json`), never art-intake.
  All forty are in (31 Dec 2026). By hand in that script: a face it misses, boxes to clear, the edge, and who is mirrored (`FLIP`: what would lie
  off the left of the screen). A new maiden: `TABLE_FIGURES_BRIEF.md`, from `npx tsx scripts/table-figures-brief.ts`; the night outfits are the
  owner's to give Gemini in the chat. The second round (1 Jan 2027, 140 pictures asked, words in `scripts/table-figures-more.ts`): `day3|4`, `night3|4`, the six outfits
  of `SEATED_OUTFITS` (`data/tableSeats.ts` lists every seat) and how she takes a game's end (`_day1_pleased|_beaten`, `_night1_…`: the same painting but for her feeling, laid over it by
  what the two have in common, `tall` and `from` in tableFigures.json; shown while she speaks of it, `seatMien`). She sits in these alone, the next at each sitting; an older cut-out comes only for
  an outfit chosen for her that has no seat. Gemini cuts its own grey: a grey dress on grey comes back torn, shaded fur or gauze gone flat grey is mended (`MEND`), a sleeve cut off straight is faded (`FADE`), and a picture left out
  goes back in the brief by itself, with what to mind (`AGAIN`). All 140 are in (1 Jan 2027). The bundle carries them 1080 px wide (`SEATED_ART`, vite.config.ts).
  The pieces and boards (owner, Dec 2026: “visuals are important”, nothing flat or clip-art) are carved in 3D and rendered into
  `src/art/table/*.webp` (1.3 MB) by `scripts/table-art/` (Blender as a Python module, see its README); drawn through
  `components/table/games/art.tsx` (`tableArt`, `Stone`, `Burst`). A new maiden needs her stones, character and arrow there.
- How strong they play (owner, 1 Jan 2027: “sometimes difficult, sometimes I want to be able to win”): `tableSkill` (`game/gameTable.ts`): a base by their best, plain or worst game (`love`/`poor` in their words; everyone
  who is no maiden in `FRIEND_HAND`, data/tables/index.ts; named on the tile), a little form each round, and easing by losses in a row. A casual player should win about half at their best, more at a plain game, 60 to 80% at their
  worst: after touching an opponent, measure with `npx tsx scripts/table-odds.ts <game>` (a minute each; never guess). Crane Flight's mark follows the same skill.
- How to play (owner, 31 Dec 2026: “If you don’t know shogi? I was also a bit confused with the mahjong”): `data/tables/rules.ts` (a goal, a few things to see, one true tip; `RULES_FIRST` open by themselves once),
  drawn with the real pieces by `table/games/RulesSheet.tsx` (the **?** in a game's header; `paused` holds the game, and a new game must honour it). A tapped dark tile says why it stays; a chosen shogi piece says how it steps (`SHOGI_HOW`, tested against the rules).
- Gossip at the maidens' tables (owner, 30 Dec 2026: “it is kinda gossip hour as well … keep things fresh every time with a big library. And it knows about what
  we did in the story”): words `data/tables/gossip/<maiden>.ts` (34 to 44 talks each, news of your deeds, the other tables, and a view of everyone), rules `game/gossip.ts`,
  order in `nextTableTalk`: one piece of news a sitting, then her own days and gossip in turn, nothing twice before all is told. She speaks only of people in your court
  (`about` lists everyone a talk names: a test checks it) and only of what this save has lived (`when`: beat, flag, summit, arc, night, office…). A new companion needs a
  view in all ten files (a test fails without); a new kind of deed in the annals that they should talk of, a pool in `news`.
- Everyone who is not a realm maiden (owner, 31 Dec 2026: the oldest favourites had run dry): a file each in `data/tables/friends/<id>.ts` (`FriendWords`: a second board game, remarks on the
  move, prizes, gossip and news, and a **pastime** you do side by side), merged into the same lookups as the maidens' (`gossipOf`, `playLines`, `claimsOf`, `tableWords().pick`). Pastimes:
  `game/pastimes.ts` maps each kind to a minigame, opened by the table through `MinigameHost` with `company` (them beside you, what they say), or to the duet (`games/DuetGame.tsx`, rules
  `tableGames/duet.ts`). Paid within the table's five rounds a day.
- The Tales of the Reign (`data/reignTales/`, `game/reignTales.ts`, `components/reign/`): forty small stories of two or three of your people, three parts 8 h apart, one at a time, from Chapter III
  and past the ending (`after: "ending"`). Your answers turn the later parts (`TalePage.by`), the last picks the Chronicle's line (`ends`), and the cast speak of it at their tables (`later`). They use
  the places' paintings and the portraits' cut-outs: no art of their own. On the Abode's card and Companions › Stories.
- Visits (owner, 31 Dec 2026: “it is more when I seek them out … see something new rather than a list of preset responses”; “small requests like she wants to make a dress”): Talk opens a talk of their story if one waits
  (`companions/talkWaits.ts`), else `components/visit/VisitScene.tsx` (rules `game/visits.ts`, words `data/visits/<id>.ts`, opened with `openVisit(id)`): a scene you walk in on, then topics you choose, each once ever, some opened
  by another's answer (`after`, `by`), what is on their mind (the table's store of talk), and favours: your answer says how it should be, you bring the goods, it is made and may end in an outfit painting (`look`). Five topics a sitting.
  A favour's main material (`choice`) is picked out by you after they ask (`pickedForFavours`, from your own gathering only): the owner's stores hold 5,000 of everything, so a request paid from stock was done as it was asked. Nothing is asked far past your craft level.
  A new companion needs a file (a test fails without); `npx tsx scripts/visit-check.ts <id>` checks one. Never fall back to repeating lines: with nothing new they would sooner do something.
- A figure on a card stands at `CARD_FACE`/`CARD_EYE` (table/TableFigure.tsx): whole head and crown, and the shoulders (owner: “not half cut off”). An icon button that is not plain gets a word instead (a round arrow read as “refresh”).
- Undertakings (owner, 31 Dec 2026: “not … radiant quests but actually stories that are substantially large and last for a while”; “go to companions and just do things for them and chat while also levelling up”): the one
  thing each companion wants made and cannot make alone. Words `data/undertakings/<id>.ts` (a maiden's six chapters and an evening, anyone else's three; types.ts explains every field), rules `game/undertakings.ts`,
  screens `components/undertakings/` (opened with `openUndertaking(id)`, utils/undertakingOpen.ts), home Companions › Stories. A chapter: a scene with a question, goods to bring (`needs`: strange resources from the crafts,
  sized in minutes of work), minutes at a craft with them beside you, a minigame together, and what comes of it. Answers are kept and turn later pages (`by`), the thing's look, the Chronicle's line and talk at tables (`later`).
  A poor making is part of the story, never a failure. A new companion needs all three files below (a test fails without). `npx tsx scripts/story-check.ts <id>` checks a file: lengths, keys, levels, places (never a
  chamber or throne painting: she is already in it).
- Between them (owner, 31 Dec 2026: “another character is waiting on someone else, like they nudge you to talk to someone so their stuff progresses”): stories that hop between two or three of your people, words `data/ties/`
  (types.ts explains every field), rules `game/ties.ts`, screens `components/ties/` (opened with `openTie(id)`). Two at once, a new one 6 h after the last began, nothing expires. Each leaves a **mark** in a hall.
  `npx tsx scripts/tie-check.ts tiesA standingA` checks files; the tests check all. Paintings of the marks `ties/<id>` (16:9, "mid"; all 28 placed 31 Dec 2026, where each stands for the square tile: `data/ties/artFocus.ts`): `TIES_BRIEF.md`, from `npx tsx scripts/ties-brief.ts --zip <out>`.
- What stands in the sect (`data/standing/`, `game/standing.ts`, `standing/StandingCard.tsx` on hall pages, the Abode, a maiden's hall): every finished undertaking and tie has a place, its look by your answers, and sights of who is
  at it (changing every 6 h, only people in your court). Each speeds its hall's work 2%, to 10% (`game/standingWork.ts`, read in `hallWorkMult`). A new undertaking needs an entry (a test fails without).
- No round to make (owner, 31 Dec 2026: “I feel like I have to talk to each every day in fear of missing out”): talks save up (`talkClock`, `TALK_BANK`, game/socialClock.ts: up to three after three days away), so do the game table's paid
  rounds (two days, `paidToday`). The roster's red seal and top places are only for those who need you (`companionStatus`; a new talk `keeps`: a green dot); `game/waitingOn.ts` + `companions/WaitsOnYou.tsx` name them. Never bring back a badge for a mere new talk.
- Whoever works beside you talks (`game/workTalk.ts`, words `data/workTalk/<id>.ts`, strip `skills/WorkCompany.tsx`): the undertaking's asides, conversations in parts that go on from day to day, their table's news and gossip,
  remarks on the craft. Each once; with nothing new they work on in silence (owner: “a limited set of dialogue it loops”). A realm maiden's own pastime: `data/tables/pastimes/<id>.ts`.
- What each of them made with you has a painting `undertakings/<companion id>` (16:9, "mid" in cards; the reward; until painted, the place): `UNDERTAKINGS_BRIEF.md`, from `npx tsx scripts/undertakings-brief.ts --zip <out>`. All 41 placed 31 Dec 2026; where each one’s subject stands (the log’s square tile, the wide card) is in `data/undertakings/artFocus.ts`.
- What's new (Settings and the Menu; owner, 31 Dec 2026: “a rundown of all what is new and how to activate … handy to have in game”): `data/whatsNew.ts` (what it is, how to begin,
  what it needs, a button to it, by release, newest first), `game/whatsNew.ts` (open yet? tried? whom to go to), `components/WhatsNewSheet.tsx`. **Every release that adds something adds its lines there.**
- The Abode's one suggestion (`game/tonight.ts`, `shell/TonightCard.tsx`): a new thing to do joins its deck rather than getting a chip or a card of its own. What still lies ahead is counted, never told
  (`game/roadAhead.ts`, on the Path and before a breakthrough): owner, 31 Dec 2026, “worried I am getting close to the end”.
- She plays, too (owner, 30 Dec 2026: “react to the gameplay and tease or strategise”): each game names the move it just saw (`game/tableGames/cues.ts`, `onBeat`'s third argument) and a maiden has
  lines for it in `data/tables/plays/<maiden>.ts` (each line once a round; `LOUD_CUES` cut in, `plan` is said when you think for 13 s and must be true advice for our rules). Prizes go both ways:
  any late win offers the peek (she steps behind the screen and you say which of three `hints`: never cards or a deck in the words, owner, 31 Dec 2026: “it makes it feel gamey”); every other loss she takes a `claim` (a forfeit by day; late, she shows you what she likes). In Jade Tiles her face pairs with yours (`tilesMatch`). Day or night is the sun/moon button in the table's corner.
- One finish for what you touch (owner, 30 Dec 2026: “style cohesion”): carved jade, lacquer and gold for pieces, bars and round buttons; people and places stay
  painted. Minigames: `minigames/playArt.tsx` (`Piece`, `Prop`, `Ground`, `GoldBurst`), pieces in `src/art/play` rendered by `scripts/table-art/play.py` (and `seated.py`:
  the Sovereign cut from a portrait), rocks and plants from `props/gather`. The hunt's strikes (`world/StrikeFx.tsx`) are white masks from the same script (`strokes`), tinted
  in the scene. Bars: `.bar-groove` with `.bar-jade|gold|cinnabar|violet` (ProgressBar has them); small round buttons: `.round-lacquer` over a painting, `.round-jade` for − and +
  (index.css). A new file in `src/art/play` shows in a running dev server only once playArt.tsx is touched.
  The round lacquer takes the colour of whose place it is (`--lacquer`: from `.book-ink`, or for the whole screen `useLacquer(id)` in `companions/lacquer.ts`;
  owner, 31 Dec 2026: “to make it uniform”); red elsewhere. Every ✕ over a painting is `.round-lacquer`; on plain paper it stays ink.
  Wherever the game waits it shows `DaoWait` (ui; jade ring, 道 seal, running pearl, `scripts/table-art/wait.py` → `public/boot`), never dots or a
  pulse. Its styles are in index.html, so it turns before the app has loaded.
- Entering a maiden's realm (owner, 31 Dec 2026: “a unique transition per realm … sleek and elegant”, “not too tacky”): `world/RealmGate.tsx` + `realmGate.css`, one gate each (ridges in cloud,
  a lotus, bamboo, frost, a sword stroke, jade doors, an edict, an orrery, an eclipse, velvet) in one composition: gate above, name and journey line below, one quiet gesture, then it opens
  onto the hall behind it. It plays again once you have been away from that realm for half an hour (`lately`, RealmHall.tsx; owner, 1 Jan 2027; kept on the phone); a tap opens at once. Pieces `src/art/gates` from `scripts/table-art/gates.py`; transform and opacity only, no live blur. See them with
  `/realms-lab.html?v=hall&realm=<id>&journey`. A new realm needs a gate in `GATE`.
- The same kind of opening stands at a few thresholds only (owner, 1 Jan 2027: “see if we need this type of stuff anywhere else to make it cohesive … opening the books”): a **book** (every companion's and the
  Chronicle: `companions/BookOpening.tsx`; one binding, `BookCover`, for the shelf tile and the book that opens; call `bookTakenFrom(el)` on the tap; cloth is shade alone over the book's ink, `src/art/books` from
  `scripts/table-art/book.py`), a **new chapter** (`story/ChapterCard.tsx`, a scroll) and **riding to war** (`CampaignScene` begins at the realm's gate; a patrol does not). Talks, visits, tales and daily things open
  at once: don't add one there. Lab: `/realms-lab.html?v=books`, `v=chapter&n=3`, `v=campaign&fresh&realm=<id>`.
- The breakthrough (`cultivation/BreakthroughStage.tsx`): the painted Sovereign inside the jade ring and the tribulation's bronze dial, the new realm's emblem in a lotus, a ring broken in three for a failure. Its pieces, the
  nine-layer dish (`LayerRing`), the Spirit Stone (`InkIcon name="stones"` is a picture), the Samsara wheel and the **app icon** (the old icon's dark lotus, in the jade ring; launcher, themed and web sizes) come from
  `scripts/table-art/crown.py`. The printed seals (`Seal`) stay ink: they are stamps, not stones.
- Qi is a liquid (owner, 1 Jan 2027: “I wanted that swirly liquidy feel”): `fx/liquid.ts`, one small WebGL shader that pours every bar of it (`QiLiquid`, `QiBar` in ui: top bar, Abode, Path, dantian) and the
  glass ball in the nine-layer dish (`orb`). For Qi and what is brewed, never for XP or time (those keep ProgressBar). It rests with `data-idle`, behind a scene and off screen; without WebGL it stands still in the same colours.
  Its shapes: `bar`, `orb` (a glass ball: the dish, the breathing exercise), `brew` (the top of a pot). A tone may be any `#rrggbb`.
- The crafting stations are carved, all of one kind (owner, 1 Jan 2027: “better all unified than one a bit different”; “a calm game so the style should also be sleek and calming”): cauldron, stove, forge, desk (`ui/Brew.tsx`: `CarvedStation`, `STATIONS`
  says where each mouth and fire lie), the Tempering Chamber's bath, sand, ring of fire, ice, drum, needles and stones, the training post and the Archive's desk (`skills/HallStage.tsx`), the fishing water and float. Pictures in `src/art/play` from `scripts/table-art/cauldron.py` and
  `stations.py`; what they hold and their fires are live (`fx/liquid.ts`: `brew`, `fire`, `fireBack|Front`, `water`). A brew or broth takes its colour from its icon (`useBrewTone`), so a new pill or dish needs nothing. Rocks, trees, herbs, snares, figures
  and places stay painted. No flat drawn props, ground line or ink grass in these scenes or the hunt (owner: “makes it look worse”): the contact shadows are the ground. The four painted stations (`props/craft`) are lore now: the First Hearths (`data/firstHearths.ts`, Archive › Relics).
  The halls' own scenes (owner, 1 Jan 2027: “training, bathing etc looked maybe weak”): `TemperStage` (you sit facing us, large, in a dim place of the trial's own; never a small figure before a busy crowd), `DrillStage` (two of
  your people spar) and `StudyStage`, on the card of the work that runs (`JobProgressCard`'s `scene`). Steam is live (`fx/liquid.ts` `steam`), and so is the void's dark (`void`). All of them at once: `/craftstage-lab.html?halls=1`.
  Worn, not polished (owner, 1 Jan 2027: “not too shiny, I like a bit of texture in my crafting tables, these are being worked on”): `worn()` and `grain()` in
  `cauldron.py` give every material its patina, soot, scratches and wood grain. The motion is detailed and expressive (same message): the recipe's real ingredients are
  thrown in and leap (`lob`, `leap`), scale falls off the anvil (`flakes`), characters rise off a talisman (`glyphRise`; all in `skills/sceneFx.ts`).
  Each craft stands in a workshop built round its station (owner, 1 Jan 2027: “make it so the craft tables fit within the room … a bit of perspective”): `scripts/table-art/workshops.py` renders floor, walls and
  what hangs there with the station's model in it unseen, so its shadow and its fire's light fall on the boards, then paints it: `src/art/rooms/<station>.webp` and `_lit` (the fire's light: over the room, flickering while you
  work, out when you rest). The picture is laid from the station's middle (`ROOM` in CraftStage.tsx, the script prints the numbers), never `cover`; move a station in `SPOT` and its room goes along, but a new `bottom` or size means a
  new render (`ST` there). Then it is drawn in ink like the regions behind the gathering (owner, same day: “a style that the 2d character cutout still kinda fits”): brushed contours, pale grey washes, mist, colour for what glows; never a shaded 3D look
  behind the painted figures. Never a washed-out landscape behind a work scene again; a hall in ruins shows its ruins.
- The garden (owner, 1 Jan 2027: “very basic graphics … not too far from our inkwash calm Chinese mystical cultivation vibes”): Sect › Herb Terrace › Plots is one painted garden whose beds are the buttons
  (`sect/GardenField.tsx`; pieces `sect/gardenPieces.tsx`, shared with its minigame). Plants at three ages come from the gathering scenes' painted herbs in each crop's colours (`python3 scripts/garden-plants.py` →
  `src/art/garden/<crop>_<1|2|3>`; a painting `props/farm/<crop>_<n>` wins), beds from `scripts/table-art/garden.py`. A new crop needs a line in `PLANTS`. A small scrolled cloud rains on what grows. Lab: `/gardenart-lab.html[?field&dark&ruins]`.
  Plants are set in turned earth and stand behind the bed's near curb (`BedFront`), one before two younger; wind crosses the beds (`gust`), mist, butterflies by day, fireflies by night.
- What stands in a scene is painted, what you press is carved (owner, 1 Jan 2027: “don’t lose too much sharpness with the Chinese ink wash and … pull that style through to all other crafts”): every station, tub, desk, drum, post, axe, trunk, pillar,
  float and bed goes through `scripts/table-art/inkwash.py` (`paint`: flat washes in sharp edges, brushed contours, the grain kept) on its way to `src/art/play|garden`. Jade buttons, stones, beads, dials and the game tables' pieces stay carved.
- The frame round a minigame or a game-table board is a fine gold wire with a small key (回) in each corner (`table/frame_slim.webp`, `scripts/table-art/slimframe.py`; owner, same day: “can be thinner”), laid over the play in `.mg-stage::after`.
- In seclusion the Abode is `cultivation/SeclusionScene.tsx` (dark in both themes) and what is sealed is not shown, never greyed out. Owner, 1 Jan 2027: “sleek mode needs to look sleek, no clutter. Just a cohesive
  good looking game”: one thing to look at, facts in one line, breakdowns behind a tap, faces rather than chips of names.
- The meridians are a jade figure (Cultivate › Meridians, `cultivation/MeridianChart.tsx`): `scripts/table-art/meridian.py` carves him (MakeHuman's CC0 body) with the gold channels in him, and writes where they lie to
  `data/cultivation/meridianLayout.json`: change a channel there and render again, never by hand in one place only. What is open is light laid over the gold, the same in both themes.
- Grounds and stone (owner, 1 Jan 2027: “very well and subtle so it does not overstimulate since these are backgrounds and panels”): `scripts/table-art/grounds.py` paints
  `src/art/ground_day|night.webp` (peaks in mist; by night the stars come first, with one faint range at the foot) and `marble_day|night.webp`. The ground is one still layer (`body::before`), never a
  background of something that scrolls; panels, sheets and Sleek's cards take `--marble` at their own `--vein-pos`, no lighter or darker than `--sleek-card` was.
  What lies on the stone is solid (owner, same day: “buttons are overlayed on the marble … cleaner and sleek”): on a button, chip, tag or tray mix a tint into `--stone`, never into transparent (end of index.css).
  A rule that paints a whole kind of thing (`.bg-paper-4` in a panel) stays in `:where()`, or it boxes in what has a look of its own (the Abode's story line, 1 Jan 2027).
- One of each part (owner, 1 Jan 2027: “different colours where needed … but style should read the same”): `docs/UI_PARTS.md` lists the one button, dropdown, switch, tab, fold, back, close, arrow and frame. What is chosen of several is
  `.picked` everywhere (gold wire, faint gold wash); a way onward is gold (`cta-link`), a button that can be pressed now `btn-go`; red only for what needs you; a gold edge only for what waits or is chosen. Coloured buttons are an ink wash (`src/art/wash.webp`).
  The round buttons' colour is `--round`; `--lacquer` is the game's own black.
- A skill's level is `SkillXpStrip`: level, dot while you learn, bar. XP left, pace and time open on a tap (`ui/LevelPeek.tsx`; owner, same day: “so we can save some space and not fill with
  text”): never print XP/h or an ETA beside a bar again.
- Rings, rims and frames are slim (owner, 1 Jan 2027: “thinner looks usually more elegant”): a fine wire or a narrow band, never a heavy frame; the dial, the hall rings, the nine-layer dish and the breakthrough's jade ring were all
  made thinner for it. And clothes fit (his trousers follow his legs; the first wrap read as “quite broad pants”).
- The maps (`ui/MapPieces.tsx`, `scripts/table-art/maps.py`): rings, lacquer plates and marks on small stones; in the dark theme each `maps/<id>` painting has a night version, gold ink on indigo (`src/art/maps/night_<id>.webp`),
  made from it by `python maps.py nights=<repo>`: run it after a map is repainted (a test fails without).
- Every choice you can give (talks, story stances, court rulings, scenes, the table) is the one `.answer` tablet (index.css; `.answer-mark` for its number or seal, `.answer-night` in a
  scene dark in both themes; it takes `--book-ink` in a maiden's scene): owner, 30 Dec 2026, “not sure if the dialogue options look clear that you can select them”. Spoken lines never wear it.
- Who sits at the game table: `dayPool` / `latePool` (`game/gameTable.ts`), the finest portraits and the season's outfits, the next one at each sitting (`TableProgress.sat`); plain or faulty
  pictures go in `NOT_AT_TABLE`. Masks: `scripts/cutouts.py` (BiRefNet, strand by strand: the earlier models left paper between locks of hair and under arms, which showed white on the dark table; never fill holes in a mask).
- Standing orders of the Forge and the Shrine: `game/standingOrders.ts` (`autoSmelt`, `lifeSkills.standingOffer`), stepped with the
  gathering, away too. Qi earned past a full reserve hardens into stones, a tenth of income (`gainQi(…, earned)`, game/qi.ts): only idle,
  meditation and Walk Qi pass `earned`; Qi from pills or stones never does, or it would be a money loop.
- Fusing shows itself first: `fusePlans`/`fusePlan` (`game/gearSmelt.ts`) are what goes in, what is sure of the result and what
  is lost; `FusePanel` lists them and “Fuse all” makes exactly those. New bonus stats are rolled only on the fuse: never preview a roll.
- Free talk (typing freely to a companion, Gemini): `src/ai/freeTalk.ts` + `FreeTalkScreen`. Its own thread
  (`GameState.freeTalk`); it reads the story but must never change stats, story or chronicle. The app calls
  Gemini with the player's key (prefs `geminiKey`, never in the save); the dev server falls back to
  `/api/companion/freetalk`. Free talk keeps a running summary of older talk (`GameState.freeTalkMemory`).
  Group Free talk (2 companions): `src/ai/groupTalk.ts`, threads in `GameState.groupTalk` keyed by `groupKey(ids)`.
- Other AI touches (Varied wording in chats/gatherings, the woven Encounter): prompts live in
  `src/ai/handlers.ts`, shared by server.ts and the app; call them with `aiFetch` and gate UI with `aiReady()`
  (`src/ai/transport.ts`), never with `AI_AVAILABLE` alone.
- Gemini model names change often (gemini-2.5-flash was retired Oct 2026): never hard-code one. `src/ai/models.ts`
  lists the key's models, picks a stable Flash (`pickModel`) and re-picks when one disappears (`withModel`).
  Keys may be the new `AQ.` format; never validate a key by its prefix.
- In the app, Gemini is called over REST via `src/ai/geminiRest.ts` (Capacitor native HTTP on Android: the WebView's
  fetch failed on answer calls with "Failed to fetch"). Don't call the @google/genai SDK from app code; it's for server.ts.
- Windows vs scenes (`src/utils/windowNav.ts`): sheets, dialogs and full-screen pages open under the top bar, which
  stays usable and closes them when tapped; scenes and story moments (dialogue, Free talk, minigames, breakthrough,
  pivotal choices) cover it. Keep new overlays in one of the two layers (z 40-50 windows, top bar 52, scenes 55+).
  Which kind for what (keep similar things alike): **full screen with ✕** for anything that plays out in the story
  or shows a painting (story scroll and choices, bond scenes, tales, dreams, weddings, the gate greeting, Mountain
  Rumours, gathering moments, hall memories, epilogue, dialogue, Free talk, breakthrough, minigames); **full page**
  for big records you browse (Dao Journal, Chronicle); **pull-down sheet** for details and choices about the screen
  you are on, and the system windows (menu, a place on the map, gear/gift/seed pickers, a skill, spots, Settings,
  Guide, Samsara); **small centred card** for a short notice that asks one thing (a companion seeking you out, your
  court's word, something newly unlocked, a masterwork received).
  Cards that open by themselves are few (owner, Dec 2026: too many pop-ups): story, the gate, a threat, rare finds and
  moments you just earned, through `useCardTurn` (2.5 min apart, held while the away report is fresh). Anything that can
  wait (someone seeking you, an invitation, venture trouble, the season's greeting, an outfit find) goes in the Abode's
  Waiting row (`shell/WaitingRow.tsx`, `quietOpen` in App) and opens on a tap.
- Spacing (one scale, so every screen reads alike; owner, Dec 2026: “predictable everywhere”): 16 px page gutter and
  between blocks on a page (`space-y-4`); 16 px inside a Panel (`p-4`); 12 px between groups inside a block (a header
  and its content, a list and its button: `ScrollHeader` gives this); 8 px between tiles in a grid and between buttons
  in a row (`gap-2`; skill and portrait card grids `gap-3`); 6 px between chips; 2-4 px between a name and its sub line.
  Sleek breathes more (owner, 1 Jan 2027: “things need room to breathe … don’t overwhelm, don’t look overly shiny”): 20 px between blocks and 18 px over
  and under a panel's contents, set once in `sleek.css`, never per screen. Matte everywhere: bars, buttons and the Qi have no highlight, lip or gloss;
  gold is for what is won or waits, never the edge of every card; no frame inside a frame (a work scene is its card's top). Notices on the
  Abode go in the one Waiting block (`shell/WaitingRow.tsx`, the next step is its last line), never as a slip of their own.
  A row of small actions in threes uses `grid-fill-3` (index.css) so a short last row still fills the width.
  Motion stays at 60-120 fps: animate transform and opacity only, never height, top or grid rows (they re-lay and
  repaint the page every frame and stuttered on the phone); no per-frame JS layout reads. In the work scenes, never
  animate inside an SVG that also holds a painted picture (each frame redraws the picture): pictures go on still
  layers (`gp-still`), live bits (glints, buds) are HTML on their own (gatherStage.css, “Layers”).
- Scrolling goes through `utils/pageScroll.ts` (window or the sheet a thing sits in; jumps, not smooth scrolls): a new page,
  hall or profile opens at its top; back to a list (roster, Life grid, Sect map) returns to where you were; starting work
  calls `scrollToWork()`; a tab tap keeps the tab row in view (a row low on the screen comes up under the top bar), and a
  tab switched from elsewhere on the page (a "Tools ›" link) calls `focusRibbon()` first. Tab content fills at least the
  screen below its row (RibbonTabs sets it) so a short tab never drops the row below the screen.
- Anything that unrolls brings itself into view: `SmoothCollapse` and `ChoicePicker` scroll the page or sheet just
  enough when the opened part would end below the screen, and so does every `<details>` (utils/reveal.ts).
- Dark theme colours (owner, Dec 2026: “the answer text is gone from the button”): `--gold`, `--jade` and `--vermilion` are lifted at night
  to read as text, so they are never a field under cream letters: use `--fill-gold|jade|vermilion` (a plain `bg-gold` with `text-white` or
  a light hex gets it by itself, index.css). `text-paper-*` turns dark at night and goes only on `bg-ink`; dark letters on a fill that stays
  bright go in KEEP (scripts/dark-theme.ts). A colour from the data as words: `.tint-text` with `--tint`. A row that says what it needs fades
  to 75, never 50. Look at a new button in the dark too.
- Folds: a toggled block uses `SmoothCollapse` (ui; builds its contents, then uncovers them, keeps them while folding
  shut); every `<details>` folds the same way by itself (`installDetailsMotion`). Both go through `utils/foldMotion.ts`: the page is laid
  out once, open, and what lies below, the panels' cut edges, the scroll and a growing sheet all move on **one clock** that never skips a
  slow frame. Separate animations fell out of step, which was the flicker (owner, 31 Dec 2026: “very smooth … I prefer smooth over snappy”). Two folds at
  once add up, a second tap turns one round, one kind of block for another (cards for rows) is `swapGlide`.
  Never `{open && <div className="anim-unroll">}` for a fold: it popped in and vanished at once. Seals, stamps and icons sit straight (no resting tilt).
- Windows and page changes ease with `EASE_GLIDE` / `GLIDE_IN` / `GLIDE_OUT` (ui/Motion), about 0.4 s: `EASE_INK` covered a third of the way in its first frame and read as a pop.
  An entrance never starts under 0.7 opacity over a page (a dark flash). While something glides the game's tick and the save wait (`utils/motionBusy.ts`).
- Skills: Character › Life is each skill's record (level, what each level opens, mastery) with a button to where it is
  worked; the work happens at that place (halls, Spirit Vein, Training Grounds, the Shrine at the Mountain Gate, the Abode,
  the hunting grounds): `src/components/skills/skillPlaces.ts`. Link "go do X" buttons to the place, not to Life.
- A speciality per station craft (`game/speciality.ts`, `GameState.specialities`; card `skills/Speciality.tsx` on the craft's
  record): one of two at Lv.25 (Swift / Thrifty) and at Lv.60 (Plenty / Sure hand), first pick free, a swap costs stones by
  realm. The engine reads its getters (`planCraft`, `craftFailChance`, `skillXpMult`, `finishJob`); a new craft effect goes there, not in the UI.
- Where an item comes from: `data/itemSources.ts` (`whereToFind`), shown in the one item sheet (`character/ItemInfoSheet.tsx`,
  with a button to each place) and the Menu's Find an item (`shell/ItemFinderSheet.tsx`). Anywhere a needed item is named, make
  it tappable: `ReqChip item={...}`, `NeedChip`, `ItemLink` (a name inside a line of text) or `ItemIcon info`. A new way to
  gain an item (a shop, a drop, a chest) gets a line in `whereToFind`.
- The player's guide: `src/data/handbook.ts` and `src/components/GameplayGuideModal.tsx`; update them when
  a system changes.
- Smooth before cool (owner, 1 Jan 2027: “I prefer a bit hotter phone and smooth fps”): whatever moves runs at a full 60 until it rests, never at 30. What draws itself steps by `FRAME_MS` from the
  screen's own refresh (never a timer) and holds a `Pace` (`utils/idleMotion.ts`): late frames make it smaller, not slower. Looping motion rests after two minutes without a touch (`data-idle`; 12 s was too soon),
  one minute once the phone says it is warm or its battery saver is on, 20 s when hot (`DaoPhonePlugin.java`). **Every new endless loop joins the
  `data-idle` list in index.css** (never `*`: entrances would stick); one that JS starts listens to `onMotionIdle`. At rest the Abode must draw 0 frames a second: one breathing figure left out kept it drawing for hours.
- The tribulations' heaven is live (`fx/tempest.ts`, two WebGL canvases over the scene: cloud, smoke or haze behind, bolts, fire or wind in front; `minigames/useTempest.ts` raises one per dialog and hands it from the gathering to the trial).
  It fades past the arena so words and buttons read. Without WebGL or with reduced motion the drawn pieces (`tribulationPieces.tsx`) stand in: keep both working.
- Vibration is Off, Soft (the same patterns at a little over half strength, `soften`; for the night) or Full (`shell/VibrationChoice.tsx`).
- Vibration (`utils/haptics.ts`, native `DaoHapticsPlugin.java`, Android 12+ composed primitives): a vocabulary, not one
  buzz. Taps get the keyboard click, buttons by colour (gold a textured brrr, `purr` in the plugin; vermilion a firm press;
  jade a two-step confirm; set in `Button`), the amount wheel a detent per step, bottom tabs a weighted click, folds open/shut, switches on/off, buy/sell a coin
  clink, sheets and cards a lift on opening and a settle on closing (`useOpenFeel`, in Sheet and ParchmentDialog), the ✕ silent (`data-haptic="none"` on a button
  that plays its own feeling); gains, levels, rare finds, threats (heartbeat), callings (knock), strikes and breakthroughs
  each have a pattern. Pick an existing `haptic.*` for a new moment; idle and background ticks stay silent.
- Pacing from a real save: `npx tsx scripts/lateSim.ts <save.json> [cult|story|acu|skills|hunt|halls|tracks|qi|joint]` runs the
  engine forward from it (the 27 Dec 2026 save: every track with unlocks ends within two weeks; the Taiyi method's
  `totalAffection * 0.004` in `computeEconomyRates` makes Qi 20 to 40 times the balance targets once a court is at 100
  Affection; left as is until the owner decides, since cutting it cuts the rate they see).
- Ideas for later: `docs/BACKLOG.md`.
