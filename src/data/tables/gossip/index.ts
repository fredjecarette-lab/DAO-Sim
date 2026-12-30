import type { TableGossip } from "./types";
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
const BY_ID = new Map(GOSSIP.map((g) => [g.id, g]));
export const gossipOf = (id: string): TableGossip | undefined => BY_ID.get(id);
