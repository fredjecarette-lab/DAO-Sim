// Where the thing a story left behind stands across its painting (ties/<id>, 16:9), for the square tile (standing/StandingCard.tsx):
// `object-position` across, set by eye (31 Dec 2026). One without an entry is centred.
const FOCUS: Record<string, number> = {
  tie_bad_likeness: 92, tie_bitter_tea: 77, tie_cracked_kettle: 100, tie_door_ajar: 50, tie_echo: 89, tie_even_match: 84, tie_false_sugar: 70,
  tie_first_wages: 89, tie_gate_coats: 16, tie_goose_queue: 32, tie_lions_winter: 74, tie_long_letter: 90, tie_low_whistle: 95, tie_night_chair: 84,
  tie_overdue: 18, tie_polite_haunting: 55, tie_round_parcel: 74, tie_short_leg: 50, tie_sixth_arm: 62, tie_spare_moon: 57, tie_supper_bell: 100,
  tie_three_queens: 86, tie_thursday_bath: 84, tie_true_mask: 74, tie_unsent: 74, tie_wall_stove: 87, tie_wrong_date: 91, tie_wrong_supper: 91,
};
export const tieArtPosition = (id: string): string => `${FOCUS[id] ?? 50}% 50%`;
