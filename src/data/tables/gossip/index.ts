import type { TableGossip } from "./types";
import { FRIENDS } from "../friends";
import { GOSSIP_YUNXI } from "./yunxi";
import { GOSSIP_CHILIAN } from "./chilian";
import { GOSSIP_FENGZHI } from "./fengzhi";
import { GOSSIP_XUANJI } from "./xuanji";
import { GOSSIP_LENGSHUANG } from "./lengshuang";
import { GOSSIP_FENGLING } from "./fengling";
import { GOSSIP_YEMO } from "./yemo";
import { GOSSIP_HUAQING } from "./huaqing";
import { GOSSIP_XINGLAN } from "./xinglan";
import { GOSSIP_CHIYUE } from "./chiyue";

export type { GossipLine, GossipTalk, GossipWhen, TableGossip } from "./types";

export const GOSSIP: TableGossip[] = [
  GOSSIP_YUNXI,
  GOSSIP_CHILIAN,
  GOSSIP_FENGZHI,
  GOSSIP_XUANJI,
  GOSSIP_LENGSHUANG,
  GOSSIP_FENGLING,
  GOSSIP_YEMO,
  GOSSIP_HUAQING,
  GOSSIP_XINGLAN,
  GOSSIP_CHIYUE,
];
/** Everyone else's (data/tables/friends): fewer talks, news of your greater deeds, a view of those they know best. */
export type AnyGossip = Omit<TableGossip, "news"> & { news: Partial<TableGossip["news"]> };
const BY_ID = new Map<string, AnyGossip>([...GOSSIP, ...FRIENDS.map((f) => ({ id: f.id, ...f.gossip }))].map((g) => [g.id, g]));
export const gossipOf = (id: string): AnyGossip | undefined => BY_ID.get(id);
