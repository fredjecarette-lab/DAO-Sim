// The Dao Tree's five branches (Character › Dao Tree); art: dao/branch_<key> (scripts/icons-brief.ts).
import type { DaoSkillDef } from "../types/game";

type BranchKey = DaoSkillDef["branch"];

export const BRANCHES: { key: BranchKey; label: string; short: string; glyph: string; desc: string }[] = [
  { key: "qi", label: "Qi & Meridian Arts", short: "Qi", glyph: "氣", desc: "Idle and meditation Qi, breakthroughs and Spirit Stones." },
  { key: "inner", label: "Inner Arts", short: "Inner", glyph: "心", desc: "Seclusion, Dao Heart, pill toxicity, the dantian and the hundred life skills." },
  { key: "martial", label: "Martial & Pill Mastery", short: "Martial", glyph: "武", desc: "Combat power, your party, herbs, pills and expeditions." },
  { key: "craft", label: "Stewardship & Craft", short: "Craft", glyph: "匠", desc: "Gathering, crafting XP, stewards, groves and companion gear." },
  { key: "guile", label: "Sovereign Guile", short: "Guile", glyph: "謀", desc: "Fame and dread, the Inner Court, domains and raids." },
];
