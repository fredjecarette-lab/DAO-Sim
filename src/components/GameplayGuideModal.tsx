import React, { useEffect, useState } from "react";
import { Flame, Castle, Users, Hammer, Swords, ChevronDown } from "lucide-react";
import { FadeSwitch, RibbonTabs, Seal, SmoothCollapse, Stagger, cx } from "./ui";
import { HANDBOOK, type HandbookChapter } from "../data/handbook";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { DaoImg } from "./DaoImg";

interface GameplayGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Open on the Handbook at this chapter (e.g. "script" from an “About the Script” link). */
  chapter?: string | null;
  /** Above story scenes when opened from one (they sit at z 55+). */
  z?: number;
}

const FLOW_STEPS = [
  {
    step: "Scroll I",
    title: "Cultivate Qi & Roam the Spirit Walk",
    desc: "Meditate inside your Cave Abode, stroll Cloudpeak's Spirit Walk ridge to discover Dao Steles, invest Dao Insight in the Dao Tree, and weather Lightning Tribulations.",
    sceneUrl: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
    icon: Flame,
    tone: "text-jade",
  },
  {
    step: "Scroll II",
    title: "Restore Your Sect & Craft Workshops",
    desc: "Raise buildings across Cloudpeak Valley (each build takes real time, from minutes to a night or two), tend the Herb Terrace, brew elixirs in the Alchemy Hall, forge blades at the Artifact Forge, and scribe battle talismans. Below the Sect map, three Sect Bounties give every check-in a small goal.",
    sceneUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    icon: Hammer,
    tone: "text-gold",
  },
  {
    step: "Scroll III",
    title: "Welcome Gate Visitors & Deepen Bonds",
    desc: "Visitors arrive at the Grand Gate (Sect map › Gate) as the main story brings them in: read each new scene and the people it introduces climb to your gate. Talk every day (each companion has her own story, choices she remembers and secrets that open with trust), give gifts, follow her personal quest and bond scenes, and watch the Inner Court: rivalries, romances between the women, letters and invitations. Her Bond Ladder shows the five rungs ahead and the gift she gives you; pin up to five favourites to your Inner Circle so they come first. Free talk (with your own Gemini key in Settings) lets you type freely to her, apart from the story; it never changes anything.",
    sceneUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    icon: Users,
    tone: "text-vermilion",
  },
  {
    step: "Scroll IV",
    title: "Bind Spirit Gear & Follow the Main Story",
    desc: "Equip forged weapons, armour and treasures in Character › Hero (everything you own is in the Bag). The main story waits on the story tile in your Abode: it glows when the next scene is ready. Daily Mandates and the Chronicle of past scenes live in the Dao Journal, the scroll button in the top bar; the Bestiary, your Collection and the Lore are kept in the Archive Pavilion in your Sect.",
    sceneUrl: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
    icon: Castle,
    tone: "text-jade",
  },
  {
    step: "Scroll V",
    title: "Explore Cities & Conquer Ten Realms",
    desc: "World › Hunt: fourteen hunting grounds with ten creatures each. Hunting runs in your activity slot (instead of gathering), even offline, eating cooked food; it trains your stance’s art, Might, Vitality and Iron Body, fills the Bestiary, and drops materials and gear. Each ground has an elite and a guardian, hunted like the rest; its first fall opens the next ground. Gear comes in 12 slots and in a set per ground (bonuses at 2/4/6 pieces); Auto-equip picks your best (your stance’s own weapon first, sets weighed in), also per companion; Character › Hero shows your fight stats, each piece’s change and your sets. Win the 10 Outer Realms through Campaigns, then hold court with their rulers: both on the Realms tab. World › Expeditions sends a squad into secret realms for rare materials, blueprints, legendary pieces and spirit pets.",
    sceneUrl: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
    icon: Swords,
    tone: "text-[#593b8b]",
  },
  {
    step: "Scroll VI",
    title: "Master the Life Skills",
    desc: "Character › Life holds 19 skills that level 1–99. Meditation grows while you cultivate; Body Tempering and Dao Rites (shrine offerings and blessings) strengthen you. Run one gathering action (mining, woodcutting, foraging, fishing or trapping; one to three spots per craft in each of the 14 regions, by what its land holds, and a few hidden ones) even while away, work it by hand (a short minigame) for bonus hauls, and turn materials into pills, gear, tools, talismans and spirit dishes. Every location has Mastery, every skill opens four Mastery perks (Lv 15/35/60/90), and Lv.99 earns a Dao Seal. Alchemy, forging, scribing and cooking each take a speciality: one of two ways at Lv.25 and again at Lv.60.",
    sceneUrl: "/src/assets/images/spirit_herb_garden_1794843101433.webp",
    icon: Hammer,
    tone: "text-gold",
  },
  {
    step: "Scroll VII",
    title: "Deepen Your Cultivation",
    desc: "Every realm has 9 layers that rise by themselves; fill the peak to break through. Choose a dense meditation spot, Breathe for bonus Qi, absorb Spirit Stones, and enter Closed-door Seclusion for 1–8 hours (×2–3 Qi, a small risk of Qi deviation). Your spirit roots favour certain arts, spots and skills. Open acupoints on the Meridians chart, watch pill toxicity, and steady your Dao Heart for Heart Demon trials. Cultivate › Path shows it all.",
    sceneUrl: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
    icon: Flame,
    tone: "text-jade",
  },
  {
    step: "Scroll VIII",
    title: "Choices, Reactions & Mending",
    desc: "Story choices are remembered. Companions who were there approve or disapprove, and lasting effects go into the Fate Ledger (Journal › Dao Path). A choice can strain a bond, but it can always be mended: over a few days, give gifts they love, talk every day and invite them to a Pavilion gathering, then make amends on their page. Scenes that involve someone wait until that person has joined your sect.",
    sceneUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    icon: Users,
    tone: "text-vermilion",
  },
  {
    step: "Scroll IX",
    title: "Patronage & Re-forging",
    desc: "Once a companion trusts you (40 Affection or Brotherhood), they share a venture they dream of. Fund it in three rounds on their page or from the Ventures ledger (the gold button on the roster): each plays a scene and adds a bonus for this life, and the third is a grand opening with a keepsake. Trouble comes after the first round; how you answer it is remembered. Funded ventures send goods every 8 hours: tap Deliveries on the Abode to collect them all. At the Forge’s Refine tab, re-forge gear for new bonus stats or fuse three alike into the next rarity, up to Immortal. Tap the Spirit Stone counter to see every place your stones can go. From Chapter IV, the Throne on the Sect map: give companions the eight offices (the realm maidens can hold one once her realm is won), hold the daily audience, mind the Righteous Alliance's pressure, and let the Empress decide or stay a grave case. Grave cases send a letter; a region in unrest sends its own case.",
    sceneUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    icon: Hammer,
    tone: "text-gold",
  },
  {
    step: "Scroll X",
    title: "The End of the Script & Samsara",
    desc: "The main story ends with a choice about the Pen of Heaven. The Epilogue then tells what became of the world, every choice you made, each realm and every companion, depending on how close you were. Turn the wheel (Samsara) to begin a new life: your soul keeps its roots and comprehension, and the people you loved remember you in echoes.",
    sceneUrl: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
    icon: Castle,
    tone: "text-[#593b8b]",
  },
];

type GuideTab = "overview" | "handbook";

/** `**bold**` inside handbook text. */
export function rich(text: string): React.ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-bold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

const HandbookChapterRow: React.FC<{ chapter: HandbookChapter; open: boolean; onToggle: () => void }> = ({ chapter, open, onToggle }) => (
  <li className="py-1">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="pressable flex w-full items-center gap-3 rounded-md py-2 text-left"
    >
      <Seal glyph={chapter.glyph} tone={open ? "vermilion" : "ink"} size={34} />
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[15px] font-bold leading-snug text-ink">{chapter.title}</span>
        <span className="block text-[12px] leading-snug text-ink-3">{chapter.summary}</span>
      </span>
      <ChevronDown className={cx("h-4 w-4 shrink-0 text-ink-3 transition-transform duration-200", open && "rotate-180")} />
    </button>
    <SmoothCollapse open={open}>
      <div className="space-y-3 pb-3 pl-[46px] pr-1">
        {chapter.sections.map((sec, i) => (
          <section key={i} className="space-y-1.5">
            {sec.heading && <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-gold">{sec.heading}</h4>}
            {sec.paras?.map((p, j) => (
              <p key={j} className="text-[13px] leading-relaxed text-ink-2">
                {rich(p)}
              </p>
            ))}
            {sec.items && (
              <ul className="space-y-1">
                {sec.items.map((it, j) => (
                  <li key={j} className="relative pl-3.5 text-[13px] leading-relaxed text-ink-2">
                    <span aria-hidden="true" className="absolute left-0 top-[0.62em] h-1.5 w-1.5 rounded-full bg-vermilion/70" />
                    {rich(it)}
                  </li>
                ))}
              </ul>
            )}
            {sec.tip && (
              <p className="rounded-md border-l-2 border-jade bg-paper-3/70 px-2.5 py-1.5 text-[12.5px] leading-relaxed text-ink-2">
                <span className="font-bold text-jade">Tip · </span>
                {rich(sec.tip)}
              </p>
            )}
          </section>
        ))}
      </div>
    </SmoothCollapse>
  </li>
);

const GameplayGuideModalView: React.FC<GameplayGuideModalProps> = ({ isOpen, onClose, chapter, z }) => {
  const [tab, setTab] = useState<GuideTab>("overview");
  const [openChapter, setOpenChapter] = useState<string | null>("start");
  useEffect(() => {
    if (!isOpen || !chapter) return;
    setTab("handbook");
    setOpenChapter(chapter);
  }, [isOpen, chapter]);
  return (
  <ParchmentDialog
    open={isOpen}
    onClose={onClose}
    z={z}
    title="Guide"
    closeLabel="Close the Guide"
    leading={<Seal glyph="道" tone="vermilion" size={30} />}
    hero={
      <div className="relative h-28 w-full overflow-hidden bg-lacquer-2">
        <DaoImg
          src="/src/assets/images/sect_village_vista_1794841687084.webp"
          alt=""
          className="h-full w-full object-cover"
          fallback={<div className="ink-mountains h-full w-full opacity-30" />}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16171c]/70 to-transparent" />
      </div>
    }
  >
    <RibbonTabs<GuideTab>
      tabs={[
        { id: "overview", label: "Overview" },
        { id: "handbook", label: "Chapters" },
      ]}
      value={tab}
      onChange={setTab}
      label="Guide sections"
    />
    <FadeSwitch switchKey={tab} index={tab === "overview" ? 0 : 1}>
    {tab === "overview" ? (
    <Stagger as="ol" className="divide-y divide-[color:var(--hairline)]">
      {FLOW_STEPS.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.step} className="flex gap-3 py-3 first:pt-1">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-lacquer-2 shadow-[0_0_0_1px_var(--thread)]">
              <DaoImg
                src={item.sceneUrl}
                alt=""
                className="h-full w-full object-cover"
                fallback={<div className="h-full w-full bg-paper-3" />}
              />
              <span className="absolute bottom-1 right-1 grid h-6 w-6 place-items-center rounded-full bg-paper-2/95">
                <Icon className={`h-3.5 w-3.5 ${item.tone}`} />
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold">{item.step}</p>
              <h3 className="font-heading text-[14.5px] font-bold leading-snug text-ink">{item.title}</h3>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-2">{item.desc}</p>
            </div>
          </li>
        );
      })}
    </Stagger>
    ) : (
      <ol className="divide-y divide-[color:var(--hairline)]">
        {HANDBOOK.map((ch) => (
          <HandbookChapterRow
            key={ch.id}
            chapter={ch}
            open={openChapter === ch.id}
            onToggle={() => setOpenChapter((cur) => (cur === ch.id ? null : ch.id))}
          />
        ))}
      </ol>
    )}
    </FadeSwitch>
  </ParchmentDialog>
  );
};

/** Closed, it skips the game's ticks (App re-renders every tick; like utils/closedSheet.ts › skipWhileClosed). */
export const GameplayGuideModal = React.memo(GameplayGuideModalView, (prev, next) => !prev.isOpen && !next.isOpen);
