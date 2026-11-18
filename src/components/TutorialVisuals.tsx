import React from "react";
import type { TutorialVisualKey } from "../data/tutorialSteps";

/**
 * Compact Xianxia ink-and-gold vector diagrams rendered inside each tutorial scroll
 * so players grasp every mechanic visually at a glance.
 */
export const TutorialDiagram: React.FC<{ visualKey: TutorialVisualKey }> = ({ visualKey }) => {
  switch (visualKey) {
    case "status":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          {/* Realm Seal -> Qi Bar -> Stones */}
          <rect x="10" y="10" width="72" height="34" rx="6" fill="#faf5ea" stroke="#a46a10" strokeWidth="1.4" />
          <circle cx="25" cy="27" r="8" fill="#1b7a58" />
          <text x="25" y="30" textAnchor="middle" fontSize="8" fill="#faf5ea" fontWeight="bold">道</text>
          <text x="56" y="24" textAnchor="middle" fontSize="8" fill="#221d18" fontWeight="600">Realm</text>
          <text x="56" y="35" textAnchor="middle" fontSize="7" fill="#5c5243">Power</text>

          <path d="M88 27 L102 27" stroke="#a46a10" strokeWidth="1.5" strokeDasharray="2 2" />
          <polygon points="102,24 108,27 102,30" fill="#a46a10" />

          <rect x="112" y="12" width="84" height="30" rx="6" fill="#faf5ea" stroke="#9ecdb9" strokeWidth="1.4" />
          <text x="154" y="23" textAnchor="middle" fontSize="7.5" fill="#145c42" fontWeight="600">Dantian Qi</text>
          <rect x="122" y="29" width="64" height="6" rx="3" fill="#d8eee3" />
          <rect x="122" y="29" width="44" height="6" rx="3" fill="#1b7a58" />

          <path d="M201 27 L213 27" stroke="#a46a10" strokeWidth="1.5" strokeDasharray="2 2" />
          <polygon points="213,24 219,27 213,30" fill="#a46a10" />

          <rect x="223" y="12" width="47" height="30" rx="6" fill="#f9efdc" stroke="#d8ad4c" strokeWidth="1.4" />
          <polygon points="246,17 254,23 246,29 238,23" fill="#e8b954" stroke="#8a570b" strokeWidth="1" />
          <text x="246" y="38" textAnchor="middle" fontSize="7" fill="#7c4d08" fontWeight="600">Stones</text>
        </svg>
      );

    case "meditate":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <text x="16" y="16" fontSize="8" fill="#5c5243" fontWeight="600">HOLD BREATH</text>
          <text x="264" y="16" textAnchor="end" fontSize="8" fill="#a46a10" fontWeight="700">RELEASE IN GOLD</text>
          <rect x="16" y="24" width="248" height="12" rx="6" fill="#dfd5be" stroke="#c9b99c" strokeWidth="1.2" />
          <rect x="148" y="24" width="58" height="12" rx="3" fill="#f2ca6b" stroke="#a46a10" strokeWidth="1.4" />
          <circle cx="177" cy="30" r="7" fill="#1b7a58" stroke="#faf5ea" strokeWidth="2" />
          <path d="M177 40 L177 49" stroke="#a46a10" strokeWidth="1.4" />
          <text x="177" y="51" textAnchor="middle" fontSize="7.5" fill="#145c42" fontWeight="700">+Bonus Qi</text>
        </svg>
      );

    case "idle_qi":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <circle cx="34" cy="27" r="14" fill="#e4f2eb" stroke="#1b7a58" strokeWidth="1.5" />
          <path d="M27 27 Q34 18 41 27 Q34 36 27 27 Z" fill="#1b7a58" opacity="0.85" />
          <text x="34" y="49" textAnchor="middle" fontSize="7" fill="#145c42" fontWeight="600">Spirit Vein</text>

          <path d="M54 27 Q96 15 138 27 T222 27" fill="none" stroke="#1b7a58" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="96" cy="21" r="3" fill="#46c995" />
          <circle cx="150" cy="31" r="3" fill="#46c995" />
          <circle cx="195" cy="23" r="3" fill="#e8b954" />
          <text x="138" y="13" textAnchor="middle" fontSize="7.5" fill="#5c5243" fontWeight="600">Flows Every Second (Online &amp; Offline)</text>

          <rect x="228" y="12" width="42" height="30" rx="6" fill="#f9efdc" stroke="#a46a10" strokeWidth="1.5" />
          <text x="249" y="25" textAnchor="middle" fontSize="7.5" fill="#8a570b" fontWeight="700">100%</text>
          <text x="249" y="35" textAnchor="middle" fontSize="7" fill="#8a570b">Ascend</text>
        </svg>
      );

    case "breakthrough":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          {/* Sky thunder -> Jade Shield -> Realm Crown */}
          <polygon points="48,6 38,23 47,23 41,38 59,19 49,19" fill="#d98c24" stroke="#851c29" strokeWidth="1" />
          <text x="48" y="49" textAnchor="middle" fontSize="7" fill="#851c29" fontWeight="600">Lightning</text>

          <path d="M68 27 L98 27" stroke="#a46a10" strokeWidth="1.5" strokeDasharray="2 2" />
          <polygon points="98,24 104,27 98,30" fill="#a46a10" />

          <path d="M140 11 C154 11 161 18 161 29 C161 38 150 44 140 46 C130 44 119 38 119 29 C119 18 126 11 140 11 Z" fill="#e4f2eb" stroke="#1b7a58" strokeWidth="1.8" />
          <text x="140" y="30" textAnchor="middle" fontSize="7.5" fill="#145c42" fontWeight="700">HOLD WARD</text>

          <path d="M170 27 L200 27" stroke="#1b7a58" strokeWidth="1.5" />
          <polygon points="200,24 206,27 200,30" fill="#1b7a58" />

          <circle cx="238" cy="25" r="14" fill="#f9efdc" stroke="#a46a10" strokeWidth="1.6" />
          <polygon points="238,14 242,22 250,22 244,27 246,35 238,30 230,35 232,27 226,22 234,22" fill="#e8b954" stroke="#8a570b" strokeWidth="1" />
          <text x="238" y="49" textAnchor="middle" fontSize="7" fill="#7c4d08" fontWeight="700">New Realm</text>
        </svg>
      );

    case "skills":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <line x1="48" y1="27" x2="112" y2="16" stroke="#c9b99c" strokeWidth="2" />
          <line x1="48" y1="27" x2="112" y2="39" stroke="#c9b99c" strokeWidth="2" />
          <line x1="112" y1="16" x2="180" y2="16" stroke="#1b7a58" strokeWidth="2" />
          <line x1="112" y1="39" x2="180" y2="39" stroke="#593b8b" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="180" y1="16" x2="236" y2="27" stroke="#a46a10" strokeWidth="2" />

          <circle cx="48" cy="27" r="10" fill="#1b7a58" stroke="#e8b954" strokeWidth="2" />
          <text x="48" y="30" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">悟</text>
          <circle cx="112" cy="16" r="8" fill="#1b7a58" />
          <circle cx="112" cy="39" r="8" fill="#593b8b" />
          <circle cx="180" cy="16" r="9" fill="#fffaf0" stroke="#1b7a58" strokeWidth="2.5" />
          <text x="180" y="19" textAnchor="middle" fontSize="9" fill="#1b7a58" fontWeight="700">+</text>
          <circle cx="180" cy="39" r="8" fill="#efe9f7" stroke="#593b8b" strokeWidth="1.5" />
          <circle cx="236" cy="27" r="10" fill="#f9efdc" stroke="#a46a10" strokeWidth="2" />
          <text x="236" y="48" textAnchor="middle" fontSize="7" fill="#7c4d08" fontWeight="600">Permanent Buff</text>
        </svg>
      );

    case "build":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          {/* Unbuilt plinth -> Pagoda Terrace + Offline Clock */}
          <ellipse cx="46" cy="37" rx="26" ry="8" fill="#efe7d6" stroke="#8b7654" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="46" y="24" textAnchor="middle" fontSize="7.5" fill="#5c5243" fontWeight="600">Empty Terrace</text>

          <path d="M84 27 L112 27" stroke="#a46a10" strokeWidth="1.5" />
          <polygon points="112,24 118,27 112,30" fill="#a46a10" />

          {/* Pagoda */}
          <rect x="134" y="25" width="32" height="16" fill="#faf5ea" stroke="#473a2b" strokeWidth="1.4" />
          <path d="M124 26 Q150 13 176 26 Z" fill="#1b7a58" stroke="#231c15" strokeWidth="1.4" />
          <path d="M133 16 Q150 6 167 16 Z" fill="#a46a10" stroke="#231c15" strokeWidth="1.3" />
          <text x="150" y="50" textAnchor="middle" fontSize="7" fill="#145c42" fontWeight="700">Sect Hall</text>

          <rect x="192" y="13" width="76" height="28" rx="6" fill="#e4f2eb" stroke="#9ecdb9" strokeWidth="1.3" />
          <text x="230" y="25" textAnchor="middle" fontSize="7.5" fill="#145c42" fontWeight="700">Passive Buffs</text>
          <text x="230" y="36" textAnchor="middle" fontSize="7" fill="#145c42">Builds Offline</text>
        </svg>
      );

    case "garden":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          {/* 1. Sow -> 2. Dew -> 3. Harvest */}
          <rect x="16" y="14" width="64" height="28" rx="6" fill="#f1e9d7" stroke="#927553" strokeWidth="1.3" />
          <ellipse cx="48" cy="26" rx="10" ry="5" fill="#7c6244" />
          <circle cx="48" cy="24" r="3" fill="#73e4b7" />
          <text x="48" y="38" textAnchor="middle" fontSize="7" fill="#221d18" fontWeight="600">1. Sow Seed</text>

          <path d="M84 28 L98 28" stroke="#1b7a58" strokeWidth="1.5" />
          <polygon points="98,25 104,28 98,31" fill="#1b7a58" />

          <rect x="108" y="14" width="64" height="28" rx="6" fill="#e4f2eb" stroke="#1b7a58" strokeWidth="1.3" />
          <path d="M140 18 C144 24 144 29 140 29 C136 29 136 24 140 18 Z" fill="#2b9eb3" />
          <text x="140" y="38" textAnchor="middle" fontSize="7" fill="#145c42" fontWeight="600">2. Tend Dew</text>

          <path d="M176 28 L190 28" stroke="#a46a10" strokeWidth="1.5" />
          <polygon points="190,25 196,28 190,31" fill="#a46a10" />

          <rect x="200" y="14" width="64" height="28" rx="6" fill="#f9efdc" stroke="#e8b954" strokeWidth="1.6" />
          <path d="M232 29 C227 22 227 17 232 15 C237 17 237 22 232 29 Z" fill="#46c995" stroke="#145c42" strokeWidth="1" />
          <circle cx="232" cy="19" r="2.2" fill="#ffe085" />
          <text x="232" y="38" textAnchor="middle" fontSize="7" fill="#8a570b" fontWeight="700">3. Gold Harvest</text>
        </svg>
      );

    case "alchemy":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <ellipse cx="44" cy="31" rx="16" ry="11" fill="#c78a35" stroke="#472f13" strokeWidth="1.5" />
          <ellipse cx="44" cy="21" rx="11" ry="3.5" fill="#8f5c1a" stroke="#472f13" strokeWidth="1.2" />
          <path d="M40 17 Q44 8 48 17" fill="#4ad19e" />
          <text x="44" y="50" textAnchor="middle" fontSize="7" fill="#5c5243" fontWeight="600">Cauldron</text>

          <path d="M68 28 L86 28" stroke="#a46a10" strokeWidth="1.5" />
          <polygon points="86,25 92,28 86,31" fill="#a46a10" />

          <circle cx="112" cy="27" r="10" fill="#e4f2eb" stroke="#1b7a58" strokeWidth="1.5" />
          <text x="112" y="30" textAnchor="middle" fontSize="8" fill="#145c42" fontWeight="700">1</text>
          <line x1="122" y1="27" x2="136" y2="27" stroke="#a46a10" strokeWidth="1.5" />
          <circle cx="146" cy="27" r="10" fill="#f9efdc" stroke="#a46a10" strokeWidth="1.5" />
          <text x="146" y="30" textAnchor="middle" fontSize="8" fill="#8a570b" fontWeight="700">2</text>
          <line x1="156" y1="27" x2="170" y2="27" stroke="#a46a10" strokeWidth="1.5" />
          <circle cx="180" cy="27" r="10" fill="#efe9f7" stroke="#593b8b" strokeWidth="1.5" />
          <text x="180" y="30" textAnchor="middle" fontSize="8" fill="#492f75" fontWeight="700">3</text>
          <text x="146" y="49" textAnchor="middle" fontSize="7" fill="#5c5243" fontWeight="600">Match Focus Order</text>

          <rect x="202" y="13" width="66" height="28" rx="6" fill="#f9efdc" stroke="#a46a10" strokeWidth="1.4" />
          <text x="235" y="25" textAnchor="middle" fontSize="8" fill="#8a570b" fontWeight="700">-50% Time</text>
          <text x="235" y="36" textAnchor="middle" fontSize="7" fill="#5c5243">Instant Elixir</text>
        </svg>
      );

    case "life":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <rect x="12" y="13" width="72" height="28" rx="6" fill="#f1e9d7" stroke="#8b7352" strokeWidth="1.3" />
          <text x="48" y="25" textAnchor="middle" fontSize="7.5" fill="#221d18" fontWeight="600">Gather</text>
          <text x="48" y="36" textAnchor="middle" fontSize="6.5" fill="#5c5243">Mine · Fish · Hunt</text>
          <path d="M90 27 L104 27" stroke="#a46a10" strokeWidth="1.5" />
          <polygon points="104,24 110,27 104,30" fill="#a46a10" />
          <rect x="114" y="13" width="56" height="28" rx="6" fill="#f9efdc" stroke="#a46a10" strokeWidth="1.4" />
          <text x="142" y="25" textAnchor="middle" fontSize="7.5" fill="#8a570b" fontWeight="700">Craft</text>
          <text x="142" y="36" textAnchor="middle" fontSize="6.5" fill="#5c5243">Pills · Dishes</text>
          <path d="M176 27 L190 27" stroke="#1b7a58" strokeWidth="1.5" />
          <polygon points="190,24 196,27 190,30" fill="#1b7a58" />
          <rect x="200" y="13" width="68" height="28" rx="6" fill="#e4f2eb" stroke="#1b7a58" strokeWidth="1.4" />
          <text x="234" y="25" textAnchor="middle" fontSize="7.5" fill="#145c42" fontWeight="700">Cultivate</text>
          <text x="234" y="36" textAnchor="middle" fontSize="6.5" fill="#145c42">Lv 1 → 99</text>
        </svg>
      );

    case "forge":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <rect x="16" y="13" width="66" height="28" rx="6" fill="#f1e9d7" stroke="#8b7352" strokeWidth="1.3" />
          <text x="49" y="25" textAnchor="middle" fontSize="7.5" fill="#221d18" fontWeight="600">Ore &amp; Stones</text>
          <text x="49" y="36" textAnchor="middle" fontSize="6.5" fill="#5c5243">Raw Materials</text>

          <path d="M88 27 L104 27" stroke="#a46a10" strokeWidth="1.5" />
          <polygon points="104,24 110,27 104,30" fill="#a46a10" />

          {/* Anvil */}
          <path d="M120 33 L162 33 L156 41 L126 41 Z" fill="#3e4752" stroke="#1b2026" strokeWidth="1.4" />
          <rect x="135" y="41" width="12" height="5" fill="#2d333b" />
          <path d="M136 27 Q141 14 147 27" fill="#f0682c" />
          <circle cx="152" cy="18" r="2" fill="#ffe175" />
          <circle cx="130" cy="20" r="1.5" fill="#ffe175" />

          <path d="M170 27 L186 27" stroke="#1b7a58" strokeWidth="1.5" />
          <polygon points="186,24 192,27 186,30" fill="#1b7a58" />

          {/* Forged Blade */}
          <rect x="198" y="13" width="68" height="28" rx="6" fill="#e4f2eb" stroke="#1b7a58" strokeWidth="1.4" />
          <line x1="210" y1="33" x2="228" y2="17" stroke="#145c42" strokeWidth="2.5" strokeLinecap="round" />
          <text x="246" y="25" textAnchor="middle" fontSize="7.5" fill="#145c42" fontWeight="700">+Power</text>
          <text x="246" y="35" textAnchor="middle" fontSize="7" fill="#145c42">+Qi/s</text>
        </svg>
      );

    case "companions":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <rect x="14" y="13" width="68" height="28" rx="6" fill="#fae9ec" stroke="#deb1b7" strokeWidth="1.4" />
          <text x="48" y="25" textAnchor="middle" fontSize="7.5" fill="#851c29" fontWeight="700">1. Gate Quest</text>
          <text x="48" y="35" textAnchor="middle" fontSize="6.5" fill="#851c29">Recruit Guest</text>

          <path d="M86 27 L102 27" stroke="#9e2433" strokeWidth="1.5" />
          <polygon points="102,24 108,27 102,30" fill="#9e2433" />

          <rect x="112" y="13" width="68" height="28" rx="6" fill="#f9efdc" stroke="#d9b97e" strokeWidth="1.4" />
          <text x="146" y="25" textAnchor="middle" fontSize="7.5" fill="#7c4d08" fontWeight="700">2. Converse</text>
          <text x="146" y="35" textAnchor="middle" fontSize="6.5" fill="#7c4d08">&amp; Gift Pills</text>

          <path d="M184 27 L200 27" stroke="#593b8b" strokeWidth="1.5" />
          <polygon points="200,24 206,27 200,30" fill="#593b8b" />

          <rect x="210" y="13" width="56" height="28" rx="6" fill="#efe9f7" stroke="#c8b5e3" strokeWidth="1.4" />
          <path d="M238 28 C234 24 230 22 230 19 C230 17 232 16 234 16 C236 16 237 17 238 19 C239 17 240 16 242 16 C244 16 246 17 246 19 C246 22 242 24 238 28 Z" fill="#9e2433" />
          <text x="238" y="37" textAnchor="middle" fontSize="7" fill="#492f75" fontWeight="700">Bond Scenes</text>
        </svg>
      );

    case "groves":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <circle cx="42" cy="27" r="14" fill="#e4f2eb" stroke="#1b7a58" strokeWidth="1.6" />
          <text x="42" y="30" textAnchor="middle" fontSize="8" fill="#145c42" fontWeight="700">Squad</text>

          <line x1="94" y1="16" x2="114" y2="36" stroke="#1b7a58" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="114" y1="16" x2="94" y2="36" stroke="#9e2433" strokeWidth="2.4" strokeLinecap="round" />
          <text x="104" y="48" textAnchor="middle" fontSize="7" fill="#5c5243" fontWeight="600">Auto-Battle</text>

          <circle cx="164" cy="27" r="14" fill="#fae9ec" stroke="#9e2433" strokeWidth="1.6" />
          <text x="164" y="30" textAnchor="middle" fontSize="8" fill="#851c29" fontWeight="700">Beast</text>

          <path d="M184 27 L198 27" stroke="#a46a10" strokeWidth="1.5" />
          <polygon points="198,24 204,27 198,30" fill="#a46a10" />

          <rect x="208" y="13" width="60" height="28" rx="6" fill="#f9efdc" stroke="#d8ad4c" strokeWidth="1.4" />
          <text x="238" y="25" textAnchor="middle" fontSize="7.5" fill="#8a570b" fontWeight="700">Stones</text>
          <text x="238" y="35" textAnchor="middle" fontSize="7" fill="#145c42" fontWeight="600">Ore &amp; Gear</text>
        </svg>
      );

    case "equip":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <rect x="20" y="13" width="66" height="28" rx="6" fill="#f9efdc" stroke="#a46a10" strokeWidth="1.4" />
          <line x1="34" y1="33" x2="48" y2="19" stroke="#8a570b" strokeWidth="2.5" strokeLinecap="round" />
          <text x="66" y="29" textAnchor="middle" fontSize="7.5" fill="#7c4d08" fontWeight="700">Blade</text>

          <path d="M94 27 L122 27" stroke="#1b7a58" strokeWidth="1.6" />
          <polygon points="122,24 128,27 122,30" fill="#1b7a58" />
          <text x="111" y="20" textAnchor="middle" fontSize="7" fill="#145c42" fontWeight="600">Equip</text>

          <rect x="134" y="10" width="128" height="34" rx="7" fill="#e4f2eb" stroke="#1b7a58" strokeWidth="1.6" />
          <circle cx="154" cy="27" r="9" fill="#1b7a58" />
          <text x="154" y="30" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">剣</text>
          <text x="210" y="24" textAnchor="middle" fontSize="8" fill="#145c42" fontWeight="700">Equipped Loadout</text>
          <text x="210" y="36" textAnchor="middle" fontSize="7" fill="#1b7a58">Combat Power &amp; Qi/s Active</text>
        </svg>
      );

    case "world":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <rect x="14" y="13" width="70" height="28" rx="6" fill="#f1e9d7" stroke="#c9b99c" strokeWidth="1.3" />
          <text x="49" y="25" textAnchor="middle" fontSize="7.5" fill="#221d18" fontWeight="700">World Map</text>
          <text x="49" y="35" textAnchor="middle" fontSize="6.5" fill="#5c5243">Cities &amp; Guilds</text>

          <path d="M88 27 L102 27" stroke="#a46a10" strokeWidth="1.4" strokeDasharray="2 2" />
          <polygon points="102,24 108,27 102,30" fill="#a46a10" />

          <rect x="112" y="13" width="70" height="28" rx="6" fill="#fae9ec" stroke="#deb1b7" strokeWidth="1.3" />
          <text x="147" y="25" textAnchor="middle" fontSize="7.5" fill="#851c29" fontWeight="700">10 Realms</text>
          <text x="147" y="35" textAnchor="middle" fontSize="6.5" fill="#851c29">Ally or Conquer</text>

          <path d="M186 27 L200 27" stroke="#593b8b" strokeWidth="1.4" strokeDasharray="2 2" />
          <polygon points="200,24 206,27 200,30" fill="#593b8b" />

          <rect x="210" y="13" width="56" height="28" rx="6" fill="#efe9f7" stroke="#c8b5e3" strokeWidth="1.3" />
          <text x="238" y="25" textAnchor="middle" fontSize="7.5" fill="#492f75" fontWeight="700">Tribute</text>
          <text x="238" y="35" textAnchor="middle" fontSize="6.5" fill="#492f75">Domain Buffs</text>
        </svg>
      );

    case "dao_path":
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <rect x="20" y="12" width="240" height="30" rx="5" fill="#f9efdc" stroke="#a46a10" strokeWidth="1.4" />
          <rect x="14" y="9" width="8" height="36" rx="3" fill="#7c4d08" />
          <rect x="258" y="9" width="8" height="36" rx="3" fill="#7c4d08" />
          <circle cx="58" cy="27" r="9" fill="#1b7a58" />
          <text x="58" y="30" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">I</text>
          <line x1="68" y1="27" x2="128" y2="27" stroke="#a46a10" strokeWidth="1.5" />
          <circle cx="140" cy="27" r="9" fill="#a46a10" />
          <text x="140" y="30" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">II</text>
          <line x1="150" y1="27" x2="210" y2="27" stroke="#c9b99c" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="222" cy="27" r="9" fill="#faf5ea" stroke="#593b8b" strokeWidth="1.5" />
          <text x="222" y="30" textAnchor="middle" fontSize="8" fill="#593b8b" fontWeight="700">III</text>
        </svg>
      );

    case "finish":
    default:
      return (
        <svg viewBox="0 0 280 54" className="h-12 w-full" aria-hidden="true">
          <line x1="26" y1="27" x2="108" y2="27" stroke="#d9b97e" strokeWidth="1.4" />
          <line x1="172" y1="27" x2="254" y2="27" stroke="#d9b97e" strokeWidth="1.4" />
          <circle cx="140" cy="27" r="20" fill="#9e2433" stroke="#e8b954" strokeWidth="2.2" />
          <text x="140" y="32" textAnchor="middle" fontSize="14" fill="#fffaf0" fontWeight="700">道</text>
          <text x="64" y="22" textAnchor="middle" fontSize="7.5" fill="#145c42" fontWeight="700">Immortal Path</text>
          <text x="216" y="22" textAnchor="middle" fontSize="7.5" fill="#851c29" fontWeight="700">Demon Path</text>
        </svg>
      );
  }
};
