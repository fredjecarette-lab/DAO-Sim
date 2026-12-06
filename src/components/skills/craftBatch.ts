// How many one tap on a recipe makes (the station's ×1 / ×5 / ×10 / All picker), so a recipe row can show what that
// whole order needs. `all`: the bulk stations' "All" (as many as you can), shown per piece.
import { createContext, useContext } from "react";

export const CraftBatch = createContext<{ count: number; all: boolean }>({ count: 1, all: false });
export const useCraftBatch = () => useContext(CraftBatch);
