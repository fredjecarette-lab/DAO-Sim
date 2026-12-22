// The book’s spine (game/bookSpine.ts `spineOf`): one sentence that carries the reader across the days between two
// chapters of her book whose times are known, when the season turned or a few days passed between them. Book voice:
// second person, past tense, never twice in one book.
//
// Placeholders: {she} {She} (he/He), {her} {Her} (his/His, the possessive), {obj} (him, the object), {herself}
// (himself), {who} (her name), {from} {to} (the seasons, lower case). Every line must read true whoever comes next in
// the book (a talk, a walk, a gathering, a scene she had with the court), so none says who sought whom.

/** Where she stood with you when the next chapter came: read from the bond scenes the book has passed. */
export type BridgeBand = "early" | "warm" | "kissed" | "lovers" | "bound" | "brothers" | "sworn";

export interface BridgePools {
  /** The season turned once, by the turning (`winter_spring`…). */
  turn: Record<"winter_spring" | "spring_summer" | "summer_autumn" | "autumn_winter", string[]>;
  /** More than one season turned, but less than a year. */
  seasons: string[];
  /** A year or more went by. */
  year: string[];
  /** Two or three days in the same season. */
  days: string[];
  /** Four days or more in the same season. */
  longer: string[];
  /** Mixed in with `days`/`longer`: lines that know where she stood with you. */
  band: Record<BridgeBand, string[]>;
  /** A rift of hers was still open (a choice of yours hurt her and you had not made it right). */
  rift: string[];
}

export const BOOK_BRIDGES: BridgePools = {
  turn: {
    winter_spring: [
      "Winter had loosened its grip on Cloudpeak before {her} story took up its thread again.",
      "The ice on the lower terraces broke in the first thaw, and the meltwater was still loud in the gullies when the next page came.",
      "By then the Spirit Garden’s first dewflowers had opened along the north beds, and the winter you had spent was a story the gardeners told.",
      "Spring came up the mountain road the way it always did, one green ledge at a time, and it found the two of you still unfinished.",
      "The last frost plums dropped their petals into the snow, the snow went to mud, and the mud to spring, and only then did the book go on.",
      "The disciples took down the winter screens from the Archive Pavilion’s windows, which meant spring had come; you would remember the season by what happened next.",
      "Somewhere between the last snowfall and the first swallows, the days carried you both on to this.",
      "Winter broke the night the river under the mountain gate began to talk again, and spring had its say from there.",
    ],
    spring_summer: [
      "Spring had turned to summer before the next of {her} story was written.",
      "The peach blossom was long gone from the gate road and the jade lotus stood open on the ponds by the time the book took up {her} story again.",
      "Summer came in on a hot wind off the lowlands, and the cicadas in the pines below the Abode were in full voice when the page turned.",
      "The spring rains dried to dust on the training yard, and with the first true heat came the next of these pages.",
      "It was summer by then: the kind where the stone steps hold the sun into the night and nobody on the mountain sleeps early.",
      "The thunder-shoot bamboo had grown past the garden wall, which is how the gardeners knew spring was over, and how you knew it too.",
      "Spring ran out between one breath and the next, the way it does on a mountain, and summer found the two of you here.",
      "The last spring storm blew itself out over the Spirit Vein, and the long bright days that followed carried you on.",
    ],
    summer_autumn: [
      "Summer burned down to autumn before the book went on.",
      "The first cold mornings brought mist up from the valley and the smell of gold millet drying on every flat roof, and with them, the next page.",
      "Autumn came to Cloudpeak the way it always had, through the maples first, and the ridge was red to the gate when the story turned again.",
      "The cicadas stopped one night without warning, and the next morning it was autumn; the book did not wait much longer.",
      "By the time the starfall chrysanthemums opened in the garden, summer was a thing you both spoke of in the past tense.",
      "The heat broke in a single night of rain, and the autumn that came after it was where {her} story picked up.",
      "Summer’s long evenings shortened into autumn’s, and somewhere in the change the next of these pages was lived.",
      "The disciples had begun to stack firewood under the eaves when the book found you both again: autumn, and the year turning toward its end.",
    ],
    autumn_winter: [
      "Autumn had given way to winter before the next page was written.",
      "The first snow came down on the Abode’s roof tiles in the night, and by morning the whole mountain had gone quiet under it.",
      "The maples were bare and the paths iced at dawn when {her} story took up again.",
      "Winter shut the high passes, as it does every year, and kept the two of you on the same mountain while it did.",
      "The last chrysanthemums froze where they stood, and the gardeners covered the night lotus beds with straw; winter, then, and the book went on.",
      "Frost came up from the gullies one morning and did not go back down: winter had settled in.",
      "The disciples lit the braziers in the halls again, the smoke rising straight up in the cold, and the next page began in that winter light.",
      "The year went to sleep under the snow, and the book woke up in it.",
    ],
  },
  seasons: [
    "More than one season turned before the book took up {her} story again; it was {to} by then.",
    "The year went round further than either of you noticed, and it was {to} when the page turned.",
    "Seasons came and went over Cloudpeak, the garden beds changed their flowers twice over, and it was {to} when the next chapter began.",
    "Between that page and this one the mountain changed its colours more than once; the book found you both again in {to}.",
    "Time ran on in the way it does at a sect, between breakthroughs and harvests, and it was {to} before the story picked up.",
    "The gardeners had sown and reaped more than once since then; it was {to} now.",
    "The book skipped the seasons in between, as books do; it was {to} when it found the two of you again.",
    "It was {to} before the next of these pages, and the {from} that came before it seemed a long way back.",
  ],
  year: [
    "A year turned over Cloudpeak before the book went on, and it came round to {to} again.",
    "The seasons made their full round and began another; it was {to} once more when the page turned.",
    "A whole year went by, the lanterns lit and put out four times over, before the story took up its thread again.",
    "It was {to} again, a year older, when the book found the two of you.",
    "The garden beds had run through every one of their herbs and come back to the first, and {her} story went on.",
    "A year is not long for a cultivator, people say; it was long enough that the next page began in another {to}.",
  ],
  days: [
    "There were a few days’ grace before the next page.",
    "A few days went by in the ordinary business of the sect: the bell at dawn, the queue at the refectory, the ledgers.",
    "The days in between were the plain kind, and the book lets them go.",
    "Some days slipped past, each of them full and none of them worth a chapter, until this one.",
    "The next few days kept the two of you busy in different corners of the mountain.",
    "A couple of days went by with the weather unchanged and the sect at its work.",
    "Two or three days later, the story went on.",
    "The days that followed were spent on cultivation and errands, and the book keeps only what came after.",
    "Not long after, though long enough for a pot of tea to go cold on a windowsill more than once, the next page came.",
    "The days between ran together, as days at a sect do: practice, meals, the evening bell.",
    "Little happened over those few days, which on Cloudpeak counts as good fortune.",
    "The book leaves out a few quiet days and picks up again here.",
  ],
  longer: [
    "Most of the season went by before the book went on.",
    "The season ran on to its last days, and the {to} lanterns were being hung along the gate road by the time the next page was lived.",
    "Several days went by: a breakthrough’s worth of quiet sitting for one of you and a pile of errands for the other.",
    "The days stacked up like the scrolls on a copyist’s desk, and the next one worth reading was this.",
    "It was days before the two of you found time for each other again, and the sect did not stop turning in between.",
    "A good part of the season was spent before this page: on work, on cultivation, on all the small things that do not make a book.",
    "The {to} days went by one after another until the season was nearly spent.",
    "More than a few days passed, and the mountain had changed its weather twice before the book took up again.",
    "The season wore on, and the book waited for this.",
    "Days went by, then more days, and the story only picked up near the end of the {to}.",
  ],
  band: {
    early: [
      "For a few days after that you were only another name on the mountain to {obj}, and {she} to you.",
      "The days that followed, you knew {obj} the way you knew a face in the refectory queue: well enough to nod to, no more.",
      "Some days went by in which you hardly crossed paths, and when you did, neither of you yet knew what to say.",
      "{She} was still a stranger to you then, and you to {obj}, though the days in between began to change that.",
      "A few days passed; you had seen {obj} about the sect and wondered, and that was all.",
      "In the days between you heard {her} name now and then in other people’s mouths, and did not yet know what it would come to mean.",
    ],
    warm: [
      "Over the days that followed {she} got into the habit of looking for you in a room without quite admitting it.",
      "A few days passed, easier than the ones before them; you had begun to know {her} footstep on the stair.",
      "In the days between you found yourself keeping things back to tell {obj}, small things, a joke from the refectory, a strange bird.",
      "The next few days put a little more ease between you, the way a path wears smooth with walking.",
      "Some days went by, and {she} learned how you took your tea, and you learned not to ask about certain things.",
      "Days passed in which nothing between you was said out loud and all of it was understood a little better.",
    ],
    kissed: [
      "In the days after, neither of you mentioned the kiss, and both of you thought about it more than once.",
      "A few days went by in which {she} met your eyes across rooms and then looked away first, every time.",
      "The days between were full of small, careful nearness: the width of a hand at the table, the same lantern on the walk home.",
      "Some days passed; {she} had taken to standing a little closer than the sect’s manners allowed, and you had taken to letting {obj}.",
      "The next few days had a new shape to them, the shape of someone waiting at the end of each one.",
      "Days went by in which {she} found reasons to pass the place you happened to be, and stopped pretending they were reasons.",
    ],
    lovers: [
      "In the days between, {she} slept in your rooms more often than in {her} own, and the sect had stopped pretending not to notice.",
      "A few days went by, ordinary on the outside; at night they were not ordinary at all.",
      "The days that followed were easy in the way of people who no longer need to ask: {her} comb on your table, your robe on {her} chair.",
      "Some days passed. You woke more than once to find {obj} already awake, watching the light come in, and did not say anything to spoil it.",
      "The next few days {she} kept close, a hand at your back on the stairs, a look across a crowded hall that nobody else was meant to read.",
      "Days went by, and you learned the small things only a lover learns: which side of the bed, which hour {she} is coldest, which word makes {obj} laugh.",
    ],
    bound: [
      "The days ran on in the quiet of a household, and {she} ran it with you.",
      "A few days passed in the plain married way: shared meals, shared quarrels over nothing, shared lamp at night.",
      "Some days went by; {she} had long since stopped knocking at your door, and you had long since stopped wanting {obj} to.",
      "The days in between were the kind no story bothers with, and the kind you would not have traded for any story.",
      "Days passed as days do for two people who have promised each other the rest of them.",
      "A few days went by at home, and {her} things and yours had got so mixed in your rooms that neither of you could say whose was whose.",
    ],
    brothers: [
      "A few days went by; {she} had taken to sitting beside you at meals without asking, which with {obj} was as good as an oath.",
      "In the days between, you trained, ate and argued in the easy way of men who already trust each other with their backs.",
      "Some days passed, and {she} began to turn up wherever trouble was likely to find you, saying {she} happened to be passing.",
      "The next few days put more weight on the friendship, and it held, the way good timber does.",
      "Days went by in which you and {obj} had nothing in particular to say, and said it at length over wine.",
      "A few days passed; you had started to know what {she} was going to say before {she} said it, and to like it anyway.",
    ],
    sworn: [
      "The days ran on, and the oath between you sat as easily as a sword in its sheath.",
      "A few days went by in the plain business of brothers: a shared jar, a borrowed coat never returned, an argument picked up where it was left.",
      "Some days passed; {she} called you brother without thinking about it now, and you answered the same way.",
      "The days between were ordinary, and {she} spent them within shouting distance, as a sworn brother does.",
      "Days went by, and nobody on the mountain any longer asked where one of you was without looking for the other.",
      "A few days passed in the easy silence of men who have already said the important things once, and meant them.",
    ],
  },
  rift: [
    "The cold between you had not thawed in the days that followed.",
    "Days went by with the hurt still standing between you like a closed door.",
    "{She} kept {her} distance over the next days, polite and far away, and you let {obj}, for now.",
    "The rift was still open when the next page came, and both of you felt it.",
    "For some days after, {she} spoke to you only when the sect’s business required it, and not a word more.",
    "What you had done still sat between you, unmended, as the days went by.",
    "{She} was courteous in the days that followed, which was worse than anger.",
    "The season wore on, and the thing between you did not wear away with it.",
  ],
};
