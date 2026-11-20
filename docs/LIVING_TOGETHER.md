# Living Together: design brief

Companions in most RPGs stand on a set spot and only have something new to say after the story
moves on. Ours live on the mountain with you. The visual-novel format lets every interaction branch,
remember and react. This update adds the three things that make that true, on top of the existing
talks (story), everyday moments (daily life), gatherings (group) and the court (pairs).

## Pillars

### 1. Spend the day together (you start it)
On a companion's page, invite them to one of six activities:

| Activity | Feel |
|---|---|
| Tea on the terrace | quiet talk, confidences |
| Sparring in the arena | playful, competitive, physical |
| An herb walk on the ridge | nature, wandering, small discoveries |
| Cooking in the Spirit Kitchen | domestic, funny, messy |
| Stargazing from the roof | night, wonder, closeness |
| A trip to the valley market | errands, haggling, gifts, people |

- **Hand-written:** every companion has their own scene for every activity (41 × 6), written in their voice.
- **Preferences:** each companion *loves* two activities, *likes* most and *dislikes* one. You learn which by trying: the scene and its rewards show it, and their page remembers it ("Loves stargazing").
- **Choices:** each scene is one beat with three replies, and the reply changes their answer.
- **Pacing:** one activity per companion per real day, on its own slot (it doesn't use up the daily conversation). Replays of an activity are allowed and use the same scene. The rewards are small, the joy is in the writing.

### 2. Closeness that grows (romance for the women, brotherhood for the men)
This replaces the generic "Kiss" and "Tryst" buttons. They played the same text for every woman, with free affection on every tap.

- **First kiss:** a one-time, hand-written scene per woman with three replies. It's the moment the relationship changes.
- **After that:** "Kiss" plays one of three short vignettes in her voice, at most once per real day.
- **First night:** a one-time, hand-written fade-to-black scene. Tasteful and in character, from shy to bold.
- **After that:** two short vignettes, at most once per real day.
- **The men:** "Share a jar" opens a one-time sworn-brother scene, then three short vignettes (drinking, sparring, keeping watch together).
- **Gates:** the existing unlocks stay (kiss at 5♥ and Chapter II, the first night at 7♥ and Chapter III).

> **Order with the bond story (director's note).** Every woman's bond story already has the canonical
> *first kiss* (milestone 2) and *first intimate night* (milestone 4), and every man's ends with the
> formal *sworn-brother* milestone. The scenes here come **after** those, never instead of them:
> - "First kiss" here = the first time *she* starts it, in daylight, unhidden; it opens after milestone 2.
> - "First night" here = the first night she asks you to stay until morning; it opens after milestone 4.
> - For the men, the first shared jar is a step of trust *toward* brotherhood: no formal oath, no "sworn".
>   (Those who already call you "Brother" from the start may keep doing so.)

### 3. They notice what you do (reactivity)
A companion who loves you notices your life. After big moments, the two or three closest companions send you a short message in their own voice:

- **A breakthrough:** pride, teasing or awe.
- **A failed breakthrough:** support, written very differently per person.
- **Welcome back,** after two or more real days away.
- **A guardian defeated.**

Delivery:
- They arrive as messages, with one unread per companion (nothing stacks), and only from companions who have joined.
- They don't count toward the daily message rhythm, but each event only reaches the closest few.

## Rules for every line

These are the same rules as the everyday moments, and they're checked by `npm run audit:dialogue`.

- **Voice:** in the companion's own voice and form of address. Tasteful, never explicit.
- **No other companions named:** they may not have joined yet.
- **No pasting:** never paste profile phrases (favourite things, pet peeves) into sentences.
- **No spoilers:** nothing about the Scribe, the Pen or the Echoes.
- **The men:** brotherhood only.
- **Rulers of realms:** domain sovereigns' scenes happen at their court or when they visit.

## Later (phase 2)
- More hand-written court whispers between pairs, so the Living Pulse rarely needs templates.
- Short personal side stories, three parts each, alongside the main talks.
