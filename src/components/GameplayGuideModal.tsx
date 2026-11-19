import React from "react";
import { Flame, Castle, Users, Hammer, Swords } from "lucide-react";
import { Button, InkIcon, Seal, Stagger } from "./ui";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { DaoImg } from "./DaoImg";

interface GameplayGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Restarts the interactive story-themed tutorial. */
  onReplayTutorial?: () => void;
}

const FLOW_STEPS = [
  {
    step: "Scroll I",
    title: "Cultivate Qi & Roam the Spirit Walk",
    desc: "Meditate inside your Cave Abode, stroll Cloudpeak's Spirit Walk ridge to discover Dao Steles, invest Insight Points into your Skill Tree, and weather Lightning Tribulations.",
    sceneUrl: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
    icon: Flame,
    tone: "text-jade",
  },
  {
    step: "Scroll II",
    title: "Restore Your Sect & Craft Workshops",
    desc: "Raise buildings across Cloudpeak Valley, tend the Spirit Garden, brew elixirs in the Alchemy Hall, forge blades at the Artifact Forge, and scribe battle talismans.",
    sceneUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    icon: Hammer,
    tone: "text-gold",
  },
  {
    step: "Scroll III",
    title: "Welcome Gate Visitors & Deepen Bonds",
    desc: "Visitors arrive at your gate one at a time as your name spreads. Talk every day (each companion has her own story, choices she remembers and secrets that open with trust), give gifts, follow her personal quest and bond scenes, and watch the Inner Court: rivalries, romances between the women, letters and invitations.",
    sceneUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    icon: Users,
    tone: "text-vermilion",
  },
  {
    step: "Scroll IV",
    title: "Bind Spirit Gear & Follow the Dao Path",
    desc: "Equip forged weapons, armor, and treasures in Character › Hero (everything you own is in the Bag). Your Main Story, daily Mandates, Bestiary and Lore live in the Dao Journal—the scroll button in the top bar.",
    sceneUrl: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
    icon: Castle,
    tone: "text-jade",
  },
  {
    step: "Scroll V",
    title: "Explore Cities & Conquer Ten Realms",
    desc: "World › Hunt: fourteen hunting grounds with ten creatures each. Hunting runs in your activity slot (instead of gathering), even offline, eating cooked food; it trains Blade Arts, Flying Sword or Spellcraft and Iron Body, fills the Bestiary, and drops materials and gear. Each ground has an elite and a guardian duel that opens the next. Gear comes in 12 slots and in a set per ground (bonuses at 2/4/6 pieces); Auto-equip picks your best, also per companion. Win the 10 Outer Realms through Campaigns, then hold court with their rulers.",
    sceneUrl: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
    icon: Swords,
    tone: "text-[#593b8b]",
  },
  {
    step: "Scroll VI",
    title: "Master the Hundred Life Skills",
    desc: "Character › Life holds 12 skills that level 1–99. Meditation grows while you cultivate; Body Tempering and Dao Rites (shrine offerings and blessings) strengthen you. Run one gathering action (mining, woodcutting, foraging, fishing or hunting) even while away, tap Play live for bonus hauls, and turn materials into pills, gear, tools, talismans and spirit dishes. Every location has Mastery; Lv.99 earns a Dao Seal.",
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
    desc: "Once a companion trusts you (40 affection), they share a venture they dream of. Fund it in three steps on their page: each opens a scene and adds a small bonus for the rest of this life. In the Bag, re-forge gear for new bonus stats or raise its rarity up to Immortal. Both are where late-game Spirit Stones go.",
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

export const GameplayGuideModal: React.FC<GameplayGuideModalProps> = ({
  isOpen,
  onClose,
  onReplayTutorial,
}) => (
  <ParchmentDialog
    open={isOpen}
    onClose={onClose}
    title="Cultivator's Initiation Scroll"
    subtitle="From obscure disciple to Sovereign"
    closeLabel="Close gameplay guide"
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
    footer={
      <div className={onReplayTutorial ? "grid grid-cols-2 gap-2.5" : ""}>
        {onReplayTutorial && (
          <Button variant="ghost" size="md" onClick={onReplayTutorial} icon={<InkIcon name="replay" size={18} />}>
            Replay tutorial
          </Button>
        )}
        <Button variant="primary" size="md" block onClick={onClose}>
          Got it
        </Button>
      </div>
    }
  >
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
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-gold">{item.step}</p>
              <h3 className="font-heading text-[14.5px] font-bold leading-snug text-ink">{item.title}</h3>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-2">{item.desc}</p>
            </div>
          </li>
        );
      })}
    </Stagger>
  </ParchmentDialog>
);
