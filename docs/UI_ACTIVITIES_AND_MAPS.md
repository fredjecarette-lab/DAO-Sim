# Life skills, hunting and maps

**Proposed next work for Dotty and Frederik to review • 2 January 2027**

Frederik put crafting, gathering and hunting animation and presentation high on the list, along with a full rethink of the sect and world maps. This is a proposal for a separate phase. The current UI trial changes none of these scenes. Coordinate new poses, backgrounds and package cost with the art and integration workstreams before generating sets.

## First playable comparison

Start with the **Artifact Forge**. At phone size the important relationship is between the hand, the hammer head and the glowing metal. Keep the anvil fixed. Let the character plant a foot, raise the hammer, accelerate down through the shoulder and elbow, catch the light at contact, rebound and settle. Hair and sleeves should follow the change in direction a little later. Keep the tongs on the same piece of metal throughout.

The current [craft stage](../src/components/skills/CraftStage.tsx) runs the forge every 1,100 ms. Its painted strike pose finishes fading in at 320 ms. The body reaches its forward extreme and sparks begin at 418 ms. Inspect those 98 ms frame by frame. The timing alone cannot establish whether the hammer touches the ingot. Check the tip against the artwork at 320, 390 and 430 px. The existing [raise](../src/art/gemini/figures/gather/forging_raise.webp) and [strike](../src/art/gemini/figures/gather/forging_strike.webp) are useful references for drawing the missing contact and recovery poses if needed.

| Moment in the existing cycle | Direction for the trial |
| --- | --- |
| 0–300 ms | Weight settles into the back foot. Furnace light catches the hammer edge. |
| 300–418 ms | Downswing. Keep one clear hand and hammer silhouette through contact. |
| 418–480 ms | The hammer meets the ingot. A brief change in the metal and a few sparks at that point are enough. |
| 480–1,100 ms | Rebound, cloth settles and the forge returns to its resting glow. Retain the heavier fifth strike. |

Give the workspace the full available width. Keep the tool and work surface clear of text. Reserve a steady strip below for the recipe, completed count, remaining time and controls. Show the real item when the game awards it. A long batch should still be pleasant to watch after a minute. Check normal speed, slow playback, Focus, a short job, a long batch, cancel, resume and reduced motion. Do not change job duration, input cost, rewards or offline progress.

## Distinct activity rhythms

| Scene | What should be readable with sound off | First comparison |
| --- | --- | --- |
| Alchemy and talismans | A breath feeds the cauldron, then the surface settles. On paper the red stroke stays attached to the brush tip and dries behind it. | One brew and one completed seal. The result remains clear with effects disabled. |
| [Gathering](../src/components/skills/GatherStage.tsx) | A pick meets a seam that opens across successive hits. A fishing line goes slack, tightens, then pulls the float under. Handled herbs bend toward the fingers. | Mining and fishing. Show the deposit changing and the line responding before the actual yield. |
| [Hunting](../src/components/world/HuntStage.tsx) | Read the quarry’s intent, the hunter’s response and the outcome. Keep feet grounded, put the companion on a separate depth plane, and keep numbers away from faces. | One close strike and one flying sword attack. Keep the existing swing clocks, hit timing, crits and defeat transition. Check a fast hunt with a companion. |

Use the existing craft, gather and hunt labs to inspect timing, then verify the same actions from a real save. In reduced motion, show pose and material state, result and count without the lunge, camera motion or travelling particles. Keep the rare, full-screen arrivals for the realm maidens.

## Two different maps

**The sect should look inhabited.** Keep the mountain stair as a continuous route from the gate to the summit. Paint halls into the terraces at the right scale, with roofs following the slope and the stairs meeting each door. Let smoke identify a working forge, warm windows a staffed hall and scaffolding a build in progress. Keep a quiet text or seal equivalent for each state. On tap, open a compact view of the hall and its available action. Preserve construction order, affordable upgrades, empty desks, story locks, audiences, style selection and companion paths.

Use the [sect guide](art-guides/sect_map_guide.svg) and [runtime geometry](../src/components/sect/mountainPainting.tsx). Both use **1000 × 1560**. An older comment in MountainSectMap mentions 1460. Start with the [ink-wash mountain](../src/art/gemini/maps/sect_inkwash.webp) as a layout reference. Test one lower terrace and one summit connection before committing to all the style variants.

**The world should make distance legible.** The [current painting](../src/art/gemini/maps/world.webp) already has strong landmarks, including the red lantern gorge, sword ridge and white peaks. Preserve their identity. Give each province a distinctive silhouette, simplify roads that disappear into mist and leave negative space beside landmarks for readable labels. A route preview should show origin, destination and travel time before departure. During travel, draw the covered distance in ink, keep the destination visible and offer a way back to the traveller. Preserve the existing scroll position and all locked-location explanations.

Use the [world guide](art-guides/world_map_guide.svg) at **1000 × 2600**. Change landmarks, road geometry and hit areas together. First test the busiest neighbouring plaques, a long route crossing two regions and a return from Azure Mist. Preserve ordinary page scrolling, with a searchable destination list for fast navigation. Keep both maps useful without moving mist, colour cues or fine gestures.

## Approval requested

Review the forge timing study first, then mining, fishing and one hunt. Review the two map compositions separately before commissioning replacement art. For each comparison, use matching saves in daylight and night ink, normal and enlarged text, motion on and reduced, plus an Android performance and package-size check before integration.
