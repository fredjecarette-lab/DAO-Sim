/**
 * The Chronicle told as a book (components/story/Chronicle.tsx): the main story read back like a novel, in the same
 * voice as the companions' books. Second person, past tense. Each scene's retelling replaces its in-game narration
 * (which speaks in the present and gives instructions); each choice's passage replaces the bare decree.
 */
export interface ChronicleBookText {
  /** Before Chapter I: who you were when it began (only in chronicle1). */
  prologue?: string;
  /** Per chapter id: how it opened (linking from the last) and what it left behind. */
  chapters: Record<string, { opening: string; closing: string }>;
  /** Per beat id: the scene, retold. */
  beats: Record<string, string>;
  /** Per `${beatId}:${choiceIndex}`: the choice you made and what came of it. */
  choices: Record<string, string>;
  /**
   * Per `${beatId}@${flag}`: the scene retold as an earlier choice left it (the beat's `variants`, same flag). It
   * replaces the beat's retelling when the story played that variant, so the book never prints the in-game narration.
   */
  variants?: Record<string, string>;
}
