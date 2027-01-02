# Fairy Yun Xi in Azure Mist

The [lotus portrait](../../../docs/art/yunxi-lotus.webp) is the identity reference. Keep the high half bun, grey almond eyes, jade petals, drop earrings and long dark hair. A few private scenes call for loose hair. Reserve the strongest highlights for satin, water, jade and the edges of the hair. Leave broad, uninterrupted washes on her cheeks.

## Reading the scene

The game chooses the conversation, dialogue, gifts, archive, affection and unlocks as usual. The portrait uses the selected episode and most recent authored choice. A new scene needs a row in story.ts with one reply string per beat, in option ID order. Match the requested expression to her reply even if the drawer has filtered out another option. W means watchful, S smiling, C cold, D sad, R surprised and Y wry. Hold one reaction for the whole line.

The four texture slots in wardrobe.ts retain their original tea choreography for Tea for No Reason. Other conversations reuse the slots for the painted poses named there. A shared texture can occupy multiple slots without an extra upload. Fullscreen art and chat use the same scene time. When the game draws the curtain, its existing night artwork takes over. The gallery keeps its own still illustrations.

## Registration and review

Use a transparent 1024 × 1536 frame. The face is 224 × 216 at (368,184). Each scene in portrait.ts selects a pair of open and closed eye textures at twice this size. The lotus, direct and lowered views each have their own landmarks in face.ts. Check the alignment of the eyes, brow mark, jaw and earrings on both the static fallback and the moving canvas. Blink blending is restricted to the eyes. Keep the hand, wrist, sleeve and any held object together in the same painting.

- Review Read Me, Then from broom to invitation, then the named greeting and posture joke in Tea for No Reason. Watch the teapot spout, the receiving cup and the waist when the cup lifts.
- Check The Thing in the Ring in the library, Mei’er returning for the third beat of Children of the Velvet Abyss and the eclipse armour in The Echo on the Terraces.
- Check small cards with their own transparent art, the seated table anchor and the post-round reactions. For Yun Xi specifically, replacing a painted cutout with a silhouette mask will break the card.
- Run `node --import tsx scripts/check-yunxi-tea.mjs` and the normal game checks. Review motion on and reduced, both in the conversation and the full painting.

## Game table

The table uses the existing gesture signal. A laugh or proud gesture brings out her smile and a sulk draws a sideways glance. A separate painted end pose takes priority where available. The 14 seats in ../table/yunxiSeats.json list the atlas cell, square crop origin and side, and original width and height in pixels. Keep the 4 × 4 sheets in that order. TableExpression.tsx masks the two eyes and mouth separately. Check the tilted head in night1 and the porcelain rim in day3 when adjusting masks.

## Guardian pilot and future paintings

For yunxi_t02 in the Guardian outfit the Pavilion component uses the complete tea painting and a separate view from the steps. Sample thumbnails and earlier costumes still use the existing wardrobe renderer. Retain the restrained motion of the pilot for future work. Keep hands, arms, hips, sleeve contacts and props fixed. Motion belongs to loose hair, small head inclinations, breathing, occasional blinks and local atmospheric effects. Keep full framing and reduced-motion stills.

Use the reviewed portraits as identity references, with distinct proportions for every adult character. Preserve the soft wash in the distance, clear silhouettes in the middle plane, and selective sheen in satin, jewelry and hair. Avoid a fixed right-facing tilt. Her attention belongs to the story. The spring portrait for yunxi_life03 shows her looking down, with the tea untouched on the stone. The separate Lilac at the Window gallery painting has a left-facing profile and fully traceable arms. See scripts/portrait-review for the gallery scan and the episode briefs.
